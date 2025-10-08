export default function Trustpilot() {
  return (
    <header>
      <div className="flex flex-wrap justify-center items-center text-center
       gap-4 sm:text-2xl bg-[#fff] md:py-12 p-4 font-sans sm:text-[1rem]">
        
        {/* Left text */}
        <span className="hidden lg:inline">Our customers say</span>
        <strong>Excellent</strong>

        {/* Stars */}
        <div className="flex gap-1">
          <span className="bg-emerald-500 text-[1rem] sm:text-[1.3rem] text-white px-1">★</span>
          <span className="bg-emerald-500 text-[1rem] sm:text-[1.3rem] text-white px-1">★</span>
          <span className="bg-emerald-500 text-[1.1rem] sm:text-[1.3rem] text-white px-1">★</span>
          <span className="bg-emerald-500 text-[1.1rem] sm:text-[1.3rem] text-white px-1">★</span>
          <span className="star-half bg-[linear-gradient(to_right,#00b67a_50%,#e5e5e5_50%)]
           bg-emerald-500 text-[1.1rem] sm:text-[1.3rem] text-white px-1">★</span>
        </div>

        {/* Rating */}
        <span className="hidden lg:inline">
          4.7 out of 5 based on 125,381 reviews
        </span>

        {/* Trustpilot */}
        <span className="text-emerald-500 text-2xl sm:text-3xl flex items-center justify-center
         relative">
          ★
          <strong className="text-black text-[0.7rem] sm:text-[0.8rem] absolute left-5 sm:left-6
           top-3 sm:top-3">
            Trustpilot
          </strong>
        </span>
      </div>
    </header>
  );
}
