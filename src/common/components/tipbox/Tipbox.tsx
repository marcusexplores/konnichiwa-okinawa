import Image from 'next/image';
import BernardThumbsup from '@/public/images/sticker-thumbsup-bernard.png';
// import MarcusThumbsup from '@/public/images/sticker-thumbsup-marcus.png';

// export const Tipbox = () => {
//   return (
//     <div className="relative w-full">
//       <Image
//         src={BernardThumbsup}
//         alt="Bernard Thumbsup"
//         width={100}
//         height={100}
//         className="absolute -top-5 -left-5 aspect-square object-contain"
//       />
//       <div className="min-h-16 rounded-lg border border-amber-400 bg-amber-100 py-4">
//         This is a tipbox. Some recommendations. This is a tipbox. Some
//         recommendations.This is a tipbox. Some recommendations
//         <br />
//       </div>
//     </div>
//   );
// };

// export const Tipbox = () => {
//   return (
//     <div className="flex w-full">
//       {/* 1. Image container dictates the height */}
//       <div className="relative -left-5 z-10 aspect-square w-24 shrink-0">
//         <Image
//           src={BernardThumbsup}
//           alt="Bernard Thumbsup"
//           fill
//           className="object-contain"
//         />
//       </div>

//       {/* 2. Text box expands horizontal & stretches vertically to match image top & bottom */}
//       <div className="-ml-6 flex flex-1 items-center rounded-lg border border-amber-400 bg-amber-100 py-2 pr-4 pl-8">
//         This is a tipbox. Some recommendations. This is a tipbox. Some
//         recommendations.This is a tipbox. Some recommendations
//         <br />
//       </div>
//     </div>
//   );
// };

export const Tipbox = () => {
  return (
    <div className="relative w-full pl-10">
      {/* 1. The tipbox div determines the dynamic height based on text content */}
      <div className="min-h-16 rounded-lg border border-amber-400 bg-amber-100 py-4 pr-4 pl-12">
        This is a tipbox. Some recommendations. This is a tipbox. Some
        recommendations. This is a tipbox. Some recommendations
      </div>

      {/* 2. Absolute overlay pinned strictly to top-0 and bottom-0 of the tipbox */}
      <div className="absolute top-0 bottom-0 left-0 w-20">
        <Image
          src={BernardThumbsup}
          alt="Bernard Thumbsup"
          fill
          className="object-contain object-bottom"
        />
      </div>
    </div>
  );
};
