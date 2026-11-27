// Dane sklepu – zmień tutaj, a zmieni się w całej stronie.
export const SITE = {
  name: 'Darthub',
  owner: 'Paweł Jańczyk',
  companyName: 'Darthub Paweł Jańczyk', // pełna nazwa firmy z CEIDG
  address: '[ulica, kod pocztowy, miasto]', // TODO: adres z CEIDG
  nip: '[NIP – w trakcie nadawania]', // TODO: wpisać po otrzymaniu
  regon: '',
  email: 'paw.twitch69@gmail.com', // TODO: docelowy mail sklepu
  phone: '',
  googleReviewsUrl: 'https://maps.app.goo.gl/2eoCKVs4TyumBHQW9',
};

export const SHIPPING = {
  paczkomat: { label: 'InPost Paczkomat', price: 2000, days: [1, 3] },
  kurier: { label: 'Kurier InPost', price: 2000, days: [1, 3] },
};
