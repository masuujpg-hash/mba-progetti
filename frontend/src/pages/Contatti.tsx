import GareContactForm from '../components/GareContactForm';

export default function Contatti() {
  return (
    <div className="bg-white selection:bg-navy selection:text-white pt-28 sm:pt-36 pb-20 md:pb-28 font-outfit">
      
      {/* ── SEZIONE CONTATTI ── */}
      <section className="px-6 max-w-7xl mx-auto">
        {/* Intestazione */}
        <div className="mb-10 sm:mb-12">
          <span className="sec-tag mb-4 shadow-2xs">
            CONTATTI
          </span>
          <h1 className="text-[#1b2a4a] text-4xl sm:text-5xl md:text-[56px] font-bold uppercase tracking-[0.04em] leading-[1.05]">
            RICHIEDI UNA CONSULENZA
          </h1>
          <p className="text-[#3d4a66] text-[17px] md:text-[18px] font-normal leading-[1.7] mt-4 w-full">
            Compila il modulo per richiedere un preventivo o una consulenza tecnica per la tua prossima gara d'appalto o progetto.
          </p>
        </div>

        {/* 2 Colonne: Form da Gare OEPV a sinistra, Recapiti a destra */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Colonna Sinistra: Modulo Gare OEPV */}
          <div className="lg:col-span-7 xl:col-span-8 w-full">
            <GareContactForm />
          </div>

          {/* Colonna Destra: 4 Blocchi Contatti */}
          <div className="lg:col-span-5 xl:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8 pt-2 border-t lg:border-t-0 lg:border-l border-[#dfe3ea] lg:pl-10">
            
            {/* Blocco 1: Studio */}
            <div>
              <span className="text-[#7b869d] text-[12px] font-semibold uppercase tracking-[0.2em] mb-2 block">
                STUDIO
              </span>
              <p className="text-[#1b2a4a] text-[16px] font-normal leading-[1.65]">
                Via Sardarulo 7<br />
                81016 San Potito Sannitico (CE)
              </p>
            </div>

            {/* Blocco 2: Telefono */}
            <div>
              <span className="text-[#7b869d] text-[12px] font-semibold uppercase tracking-[0.2em] mb-2 block">
                TELEFONO
              </span>
              <p className="text-[#1b2a4a] text-[16px] font-semibold leading-[1.65]">
                <a href="tel:+393286285861" className="hover:text-[#1b2a4a]/70 transition-colors">
                  328 6285861
                </a>
              </p>
            </div>

            {/* Blocco 3: E-mail */}
            <div>
              <span className="text-[#7b869d] text-[12px] font-semibold uppercase tracking-[0.2em] mb-2 block">
                E-MAIL
              </span>
              <p className="text-[#1b2a4a] text-[16px] font-normal leading-[1.65] space-y-1">
                <a href="mailto:arch.mariobiondi@gmail.com" className="hover:text-[#1b2a4a]/70 transition-colors block">
                  arch.mariobiondi@gmail.com
                </a>
                <a href="mailto:mario.biondi@archiworldpec.it" className="hover:text-[#1b2a4a]/70 transition-colors block">
                  PEC mario.biondi@archiworldpec.it
                </a>
              </p>
            </div>

            {/* Blocco 4: Dati */}
            <div>
              <span className="text-[#7b869d] text-[12px] font-semibold uppercase tracking-[0.2em] mb-2 block">
                DATI
              </span>
              <p className="text-[#1b2a4a] text-[16px] font-normal leading-[1.65]">
                P. IVA 04274770611
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
