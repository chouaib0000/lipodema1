import Contact from '../../../views/Contact';
import { t } from '../../../i18n/t';
import { Page, pageMetadata } from '../../../seo/next';

export const metadata = pageMetadata('/contact');

const copy = {
  contactDescription: t('contactDescription'),
  address: t('address'),
  phone: t('phone'),
  whatsapp: t('whatsapp'),
  email: t('email'),
  openingHours: t('openingHours'),
  mondayFriday: t('mondayFriday'),
  saturday: t('saturday'),
  sunday: t('sunday'),
  internationalPatients: t('internationalPatients'),
  medicalStayInfo: t('medicalStayInfo'),
};

export default function Route() {
  return (
    <Page path="/contact">
      <Contact copy={copy} />
    </Page>
  );
}
