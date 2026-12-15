const OurStory = () => {
  return (
    <div className="w-screen bg-white md:h-[70vh] py-12 flex flex-col">
      <div className="w-[80%] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex-1">
          <p className="text-sm font-semibold tracking-wide text-[#454F5E]">OUR STORY</p>
          <h4 className="font-bold text-2xl md:text-3xl w-[90%] text-[#0F172A] mt-2">
            Known for the reliable delivery of specialist solutions on complex projects
          </h4>
        </div>
        <div className="flex-1">
          <p className="text-[#454F5E] leading-relaxed">
            Founded on March 17, 2018, Total Builders Ltd. is quickly rising in Rwanda's construction industry,
            transforming visions into reality across multiple sectors. Proudly Rwandan and privately owned, we
            bring together a highly skilled team and innovative solutions to deliver on projects of all scales and
            complexities.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OurStory;
