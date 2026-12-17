
// import { useEffect, useState } from "react";
// import { ArrowUp, ArrowDown } from "lucide-react";

// const FloatingScroll = () => {
//   const [scrollProgress, setScrollProgress] = useState(0);

//   useEffect(() => {
//     const updateProgress = () => {
//       const scrollTop = window.scrollY;

//       const scrollHeight =
//         document.documentElement.scrollHeight - window.innerHeight;

//       const progress =
//         scrollHeight > 0
//           ? Math.round((scrollTop / scrollHeight) * 100)
//           : 0;

//       setScrollProgress(progress);
//     };

//     updateProgress();

//     window.addEventListener("scroll", updateProgress, {
//       passive: true,
//     });

//     window.addEventListener("resize", updateProgress);

//     return () => {
//       window.removeEventListener("scroll", updateProgress);
//       window.removeEventListener("resize", updateProgress);
//     };
//   }, []);

//   const handleScroll = () => {
//     if (scrollProgress < 50) {
//       window.scrollTo({
//         top: document.documentElement.scrollHeight,
//         behavior: "smooth",
//       });
//     } else {
//       window.scrollTo({
//         top: 0,
//         behavior: "smooth",
//       });
//     }
//   };

//   const isAtTop = scrollProgress === 0;

//   return (
//     <button
//       type="button"
//       onClick={handleScroll}
//       aria-label={isAtTop ? "Scroll to bottom" : "Scroll to top"}
//       title={isAtTop ? "Scroll to bottom" : "Scroll to top"}
//    className="fixed bottom-1 right-6 z-[1000] flex h-14 w-14 items-center justify-center rounded-full shadow-xl transition-transform duration-300 hover:scale-110 sm:bottom-[120px] sm:right-8"
//       style={{
//         background: `conic-gradient(
//           #4F46E5 ${scrollProgress}%,
//           rgba(148, 163, 184, 0.25) ${scrollProgress}%
//         )`,
//       }}
//     >
//       <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white text-slate-800 dark:bg-slate-900 dark:text-white">
//         {isAtTop ? (
//           <ArrowDown size={22} />
//         ) : (
//           <ArrowUp size={22} />
//         )}
//       </span>
//     </button>
//   );
// };

// export default FloatingScroll;

import { useEffect, useState } from "react";
import { ArrowUp, ArrowDown } from "lucide-react";

const FloatingScroll = () => {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;

      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        scrollHeight > 0
          ? Math.round((scrollTop / scrollHeight) * 100)
          : 0;

      setScrollProgress(progress);
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  const handleScroll = () => {
    if (scrollProgress < 50) {
      window.scrollTo({
        top: document.documentElement.scrollHeight,
        behavior: "smooth",
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const isAtTop = scrollProgress === 0;

  return (
    <button
      type="button"
      onClick={handleScroll}
      aria-label={isAtTop ? "Scroll to bottom" : "Scroll to top"}
      title={isAtTop ? "Scroll to bottom" : "Scroll to top"}
      className="fixed bottom-[88px] right-5 z-[1005] flex h-14 w-14 items-center justify-center rounded-full shadow-xl transition-transform duration-300 hover:scale-110 sm:bottom-[112px] sm:right-8"
      style={{
        background: `conic-gradient(
          #4F46E5 ${scrollProgress}%,
          rgba(148, 163, 184, 0.25) ${scrollProgress}%
        )`,
      }}
    >
      <span className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white text-slate-800 dark:bg-slate-900 dark:text-white">
        {isAtTop ? <ArrowDown size={22} /> : <ArrowUp size={22} />}
      </span>
    </button>
  );
};

export default FloatingScroll;