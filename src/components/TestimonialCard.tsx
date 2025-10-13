import Image from "next/image";

interface TestimonialCardProps {
  avatar: string;
  name: string;
  username: string;
  content: string;
}

export default function TestimonialCard({
  avatar,
  name,
  username,
  content,
}: TestimonialCardProps) {
  return (
    <div className="w-full p-3">
      <div className="px-5 md:px-6 py-6 md:py-8 border border-gray-800 rounded-2xl md:rounded-3xl hover:border-gray-700 transition-colors">
        <div className="flex items-center gap-3 mb-4">
          <Image
            src={avatar}
            alt={name}
            className="rounded-full"
            width={48}
            height={48}
          />
          <div>
            <h3 className="text-lg md:text-xl text-white font-medium">
              {name}
            </h3>
            <p className="text-xs md:text-sm text-gray-400">{username}</p>
          </div>
        </div>
        <p className="text-sm md:text-base text-white/80 leading-relaxed">
          {content}
        </p>
      </div>
    </div>
  );
}
