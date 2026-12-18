import BLOG from "~/blog.config";

export const Footer: React.FC = () => {
  return (
    <div className="mt-16 shrink-0 m-auto w-full max-w-2xl px-4 text-zinc-500 dark:text-zinc-400">
      <hr className="border-zinc-200 dark:border-zinc-800" />
      <div className="flex justify-center my-6 text-xs">
        <p>© {BLOG.author}</p>
      </div>
    </div>
  );
};
