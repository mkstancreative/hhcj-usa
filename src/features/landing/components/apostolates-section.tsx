import { Link } from '@tanstack/react-router';
import { Reveal } from './reveal';

export function ApostolatesSection() {
  return (
    <section id="apostolates" className="py-[70px] md:py-[110px] bg-[#eef4fb]">
      <div className="max-w-[1240px] mx-auto px-5 md:px-[40px]">
        <Reveal className="text-center mb-[60px]">
          <span className="font-montserrat text-[11px] font-semibold tracking-[4px] uppercase text-[#5bb8e8] block mb-4">
            Our Apostolates
          </span>
          <h2 className="font-cormorant text-[clamp(32px,4vw,52px)] font-semibold leading-[1.1] text-[#1b4fa8]">
            Mission in Action
          </h2>
          <div className="w-[60px] h-[2px] bg-[#5bb8e8] mx-auto my-[18px]"></div>
          <p className="font-lato text-[17px] leading-[1.85] text-[#5a6a80]">
            Through education, healthcare, and pastoral care, our sisters serve
            the full spectrum of human need with the love of Christ.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
          <Reveal
            delay={100}
            className="bg-white rounded-[16px] p-[36px_28px] border-t-[3px] border-t-[#3a9ed4] shadow-[0_4px_20px_rgba(27,79,168,0.07)] text-center transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_16px_40px_rgba(27,79,168,0.14)]"
          >
            <div className="w-[60px] h-[60px] bg-[#1b4fa8] rounded-full flex items-center justify-center mx-auto mb-[20px] text-[26px]">
              🎓
            </div>
            <h3 className="font-cormorant text-[clamp(20px,2.5vw,27px)] font-semibold text-[#1b4fa8] mb-[12px]">
              Education
            </h3>
            <p className="font-lato text-[15px] leading-[1.85] text-[#5a6a80]">
              Running schools and literacy programs that empower children and
              adults — especially women — with knowledge and tools to transform
              their communities.
            </p>
          </Reveal>

          <Reveal
            delay={200}
            className="bg-white rounded-[16px] p-[36px_28px] border-t-[3px] border-t-[#3a9ed4] shadow-[0_4px_20px_rgba(27,79,168,0.07)] text-center transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_16px_40px_rgba(27,79,168,0.14)]"
          >
            <div className="w-[60px] h-[60px] bg-[#1b4fa8] rounded-full flex items-center justify-center mx-auto mb-[20px] text-[26px]">
              🏥
            </div>
            <h3 className="font-cormorant text-[clamp(20px,2.5vw,27px)] font-semibold text-[#1b4fa8] mb-[12px]">
              Healthcare
            </h3>
            <p className="font-lato text-[15px] leading-[1.85] text-[#5a6a80]">
              Providing medical care, health education, and healing ministry to
              underserved communities across the USA and in our international
              missions.
            </p>
          </Reveal>

          <Reveal
            delay={300}
            className="bg-white rounded-[16px] p-[36px_28px] border-t-[3px] border-t-[#3a9ed4] shadow-[0_4px_20px_rgba(27,79,168,0.07)] text-center transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_16px_40px_rgba(27,79,168,0.14)]"
          >
            <div className="w-[60px] h-[60px] bg-[#1b4fa8] rounded-full flex items-center justify-center mx-auto mb-[20px] text-[26px]">
              ⛪
            </div>
            <h3 className="font-cormorant text-[clamp(20px,2.5vw,27px)] font-semibold text-[#1b4fa8] mb-[12px]">
              Pastoral Care
            </h3>
            <p className="font-lato text-[15px] leading-[1.85] text-[#5a6a80]">
              Walking alongside the sick, the grieving, and the marginalized —
              offering spiritual companionship, sacramental ministry, and the
              healing presence of God&apos;s love.
            </p>
          </Reveal>
        </div>

        <Reveal className="text-center mt-[40px]">
          <Link
            to="/about/history"
            className="btn-outline-navy inline-flex items-center gap-2 py-[15px] px-[34px] rounded-full font-montserrat text-[13px] font-bold tracking-[2px] uppercase no-underline cursor-pointer transition-all duration-300"
          >
            Learn About All Apostolates
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
