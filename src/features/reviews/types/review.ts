
export type ReviewProfile = {
  firstName: string | null;
  lastName: string | null;
};

export type Review = {
  id: string;
  userId: string;
  productId: string;
  rate: number;
  text: string;
  createdAt: string;
  profile: ReviewProfile | null;
};
