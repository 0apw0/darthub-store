// Dane sklepu – zmień tutaj, a zmieni się w całej stronie.
export const SITE = {
  name: 'Darthub',
  owner: 'Paweł Jańczyk',
  companyName: 'Darthub Paweł Jańczyk', // pełna nazwa firmy z CEIDG
  address: 'ul. Zadole 44a/80, 40-719 Katowice',
  nip: 'w trakcie nadawania', // TODO: wpisać NIP po otrzymaniu
  regon: '',
  email: 'paw.twitch69@gmail.com', // TODO: docelowy mail sklepu
  phone: '',
  // Link do filmu YouTube z instrukcją montażu ringu (Autodarts). Pusty = strona i linki ukryte.
  autodartsVideo: 'https://youtu.be/_hs8Tb-fKso',
  googleReviewsUrl: 'https://maps.app.goo.gl/2eoCKVs4TyumBHQW9',
};

export const SHIPPING = {
  paczkomat: { label: 'InPost Paczkomat', price: 2000, days: [1, 3] },
  kurier: { label: 'Kurier InPost', price: 2000, days: [1, 3] },
};
