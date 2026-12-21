import { screen } from '@testing-library/react';
import { renderWithI18n } from '../../test/render';
import { ModalContacts } from './ModalContacts';

describe('ModalContacts', () => {
  it('renders email and tel links plus messenger badges', () => {
    renderWithI18n(<ModalContacts onClose={() => {}} />);

    expect(screen.getByRole('link', { name: 'rudenko.serhii.v@gmail.com' })).toHaveAttribute(
      'href',
      'mailto:rudenko.serhii.v@gmail.com'
    );
    expect(screen.getByRole('link', { name: '+380504521144' })).toHaveAttribute(
      'href',
      'tel:+380504521144'
    );
    expect(screen.getByAltText('Email icon')).toBeInTheDocument();
    expect(
      screen.getByAltText('Available messengers: Telegram, Viber, WhatsApp')
    ).toBeInTheDocument();
  });
});
