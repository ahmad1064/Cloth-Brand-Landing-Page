interface Review {
  author: string;
  text: string;
  rating: number;
  avatar: string;
}

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="rounded-[2rem] border border-slate-200/10 bg-slate-100/90 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.12)]">
      <div className="flex items-center gap-4">
        <img src={review.avatar} alt={review.author} className="h-16 w-16 rounded-full object-cover" />
        <div>
          <p className="font-semibold text-slate-950">{review.author}</p>
          <div className="flex gap-1 text-red-600">{'★'.repeat(review.rating)}</div>
        </div>
      </div>
      <p className="mt-5 text-base leading-7 text-slate-700">{review.text}</p>
    </article>
  );
}
 