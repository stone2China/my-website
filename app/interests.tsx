import interests from "@/data/info/interests.json";

// The OPanel banner alternates with the Calcium stacked-image layout.
export function Interests() {
  return <>
    {interests.map((item, index) => item.banner ? (
      <section key={item.name} className="relative border h-52 max-sm:h-fit rounded-xl overflow-hidden bg-muted shadow-sm flex max-sm:flex-col items-center justify-between max-sm:pt-5">
        <img className="h-full max-sm:h-40 w-[44%] max-sm:w-full object-contain" src={item.image} alt=""/>
        <div className="h-full px-11 max-lg:px-6 py-7 max-sm:pt-4 flex flex-col justify-center items-end max-sm:items-center gap-4 text-right max-sm:text-center">
          <h3 className="text-3xl font-semibold">{item.name}</h3>
          <p className="text-lg max-lg:text-base">{item.description}</p>
        </div>
      </section>
    ) : (
      <section key={item.name} className="flex max-md:flex-col-reverse justify-between items-center max-md:gap-10 md:py-14">
        <div className="flex-1 flex flex-col gap-4 max-md:text-center text-balance">
          {index === 0 && <h2 className="text-theme dark:text-emerald-400 text-base font-medium tracking-widest">兴趣爱好</h2>}
          <h3 className="text-3xl font-semibold">{item.name}</h3>
          <p className="text-lg max-lg:text-base">{item.description}</p>
        </div>
        {item.unframed ? (
          <img className="md:w-1/2 w-full max-w-[420px] max-md:max-w-[300px] md:mr-[8%] object-contain" src={item.image} alt=""/>
        ) : (
        <div className="flex-2 max-md:flex-none relative w-full max-w-[530px] md:mr-[8%] md:[&>*]:rotate-x-6 md:[&>*]:rotate-y-12 md:[&>*]:rotate-z-6">
          <div aria-hidden="true" className="absolute max-md:hidden shadow-lg translate-x-[15%] -translate-y-[16%] w-full aspect-[1.85] rounded-xl bg-[#ffde82]"/>
          <img className="relative w-full aspect-[1.85] object-contain rounded-xl shadow-xl bg-[#107857]" src={item.image} alt=""/>
        </div>
        )}
      </section>
    ))}
  </>;
}
