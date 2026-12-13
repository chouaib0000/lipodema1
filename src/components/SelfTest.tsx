'use client';

import { useState } from 'react';
import Link from 'next/link';
import { RotateCcw } from 'lucide-react';
import { SELF_TEST } from '../content/self-test';
import { whatsappLink } from '../config/site';
import { WhatsAppIcon } from './MobileActionBar';

type Answer = 'oui' | 'non';

function verdict(yes: number) {
  if (yes === 0) return { title: 'Aucun des signes du questionnaire', text: 'Vous n’avez coché aucun des signes habituels du lipœdème. Si une gêne ou une douleur persiste, parlez-en à votre médecin.' };
  if (yes === 1) return { title: 'Un seul signe', text: 'Un signe isolé ne suffit pas à évoquer un lipœdème. S’il vous gêne ou s’aggrave, un avis médical reste utile.' };
  return { title: `${yes} signes sur ${SELF_TEST.length}`, text: 'Plusieurs « oui » justifient une consultation. Seul un examen clinique permet de confirmer ou d’écarter un lipœdème.' };
}

/**
 * Self-questionnaire. It does not diagnose anything: it only helps decide whether to consult.
 * Answers stay in the component state. They are never stored, sent to analytics or put in
 * the WhatsApp message (health data).
 */
export default function SelfTest() {
  const [answers, setAnswers] = useState<Record<number, Answer>>({});
  const done = Object.keys(answers).length;
  const complete = done === SELF_TEST.length;
  const result = verdict(Object.values(answers).filter((a) => a === 'oui').length);

  return (
    <div className="overflow-hidden rounded-[28px] bg-white ring-1 ring-rose-200" id="questionnaire">
      <div className="h-1.5 bg-rose-100" aria-hidden="true">
        <div className="h-full origin-left bg-rose-600 transition-transform duration-500 ease-out" style={{ transform: `scaleX(${done / SELF_TEST.length})` }} />
      </div>
      <div className="divide-y divide-rose-100 px-5 sm:px-8">
        {SELF_TEST.map((q, i) => (
          <div key={q} role="radiogroup" aria-labelledby={`auto-test-q${i}`} className="flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <p id={`auto-test-q${i}`} className="text-[17px] !leading-snug text-ink">{q}</p>
            <div className="flex shrink-0 gap-2">
              {(['oui', 'non'] as const).map((v) => (
                <label key={v} className="relative cursor-pointer">
                  <input type="radio" name={`auto-test-${i}`} value={v} checked={answers[i] === v} onChange={() => setAnswers((a) => ({ ...a, [i]: v }))} className="peer sr-only" />
                  <span className="grid min-h-[44px] min-w-[72px] place-items-center rounded-full text-[15px] font-semibold text-ink/75 ring-1 ring-rose-200 transition-colors hover:ring-rose-400 peer-checked:bg-rose-600 peer-checked:text-white peer-checked:ring-rose-600 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-rose-700">
                    {v === 'oui' ? 'Oui' : 'Non'}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="bg-rose-50 px-5 py-6 sm:px-8" aria-live="polite">
        {complete ? (
          <>
            <p className="font-serif text-3xl text-ink">{result.title}</p>
            <p className="mt-2 max-w-prose text-[16px] text-ink/80">{result.text}</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href="/contact" className="btn-primary">Prendre rendez-vous</Link>
              <a href={whatsappLink('Bonjour, j’ai rempli le questionnaire du site et je souhaite un avis.')} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                <span className="text-[#1FA855]"><WhatsAppIcon /></span> Demander un avis
              </a>
              <button type="button" onClick={() => setAnswers({})} className="inline-flex min-h-[44px] items-center justify-center gap-2 px-3 text-[15px] font-semibold text-rose-700">
                <RotateCcw size={16} aria-hidden="true" /> Recommencer
              </button>
            </div>
          </>
        ) : (
          <p className="text-[15px] text-ink/75">
            {done} réponse{done > 1 ? 's' : ''} sur {SELF_TEST.length}. Ce questionnaire ne remplace pas un diagnostic. Vos réponses ne sont ni enregistrées ni envoyées.
          </p>
        )}
      </div>
    </div>
  );
}
