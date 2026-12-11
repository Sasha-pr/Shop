// Review texts and author names live in the i18n dictionaries (review.<id>, who.<id>),
// so only language-independent data is stored here.
export const customerReviews = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6'].map((id) => ({
  id,
  rating: 5,
}));

export const productReviews = [
  { id: 'p1', date: '2023-08-14', rating: 5 },
  { id: 'p2', date: '2023-08-15', rating: 5 },
  { id: 'p3', date: '2023-08-16', rating: 5 },
  { id: 'p4', date: '2023-08-17', rating: 5 },
  { id: 'p5', date: '2023-08-18', rating: 5 },
  { id: 'p6', date: '2023-08-19', rating: 5 },
];
