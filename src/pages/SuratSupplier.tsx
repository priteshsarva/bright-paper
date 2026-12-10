import { Link, useNavigate } from 'react-router-dom';
import { Warehouse, Scissors, Truck, Award, MapPin, Phone } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import LocationMap from '../components/LocationMap';
import Seo from '../components/Seo';
import backgroundImage from '../assets/images/bgOfAllheaders.jpeg';
import { COMPANY_INFO } from '../constants';
import { PAGE_SEO } from '../constants/seo';

// Local landing page for searches like "paper supplier in Surat" and
// "duplex board dealer Surat". Product facts (GSM ranges, uses) match
// PRODUCT_DATA in ProductDetail.tsx: keep them in step.

const PRODUCTS = [
  { slug: 'fbb', name: 'FBB (Folding Box Board)', detail: '200-400 GSM. For pharma, cosmetic, food and gift boxes.' },
  { slug: 'sbs', name: 'SBS Board', detail: '200-450 GSM, C1S and C2S. For premium packaging and displays.' },
  { slug: 'duplex-board', name: 'Duplex Board', detail: '200-450 GSM, white and grey back. For cartons and packaging boxes.' },
  { slug: 'kappa-board', name: 'Kappa Board / Grey Board', detail: '1mm-4mm. For book binding, rigid boxes and covers.' },
  { slug: 'virgin-paper', name: 'Virgin Kraft Paper', detail: '80-250 GSM. For premium packaging, labels and printing.' },
  { slug: 'recycled-kraft-paper', name: 'Recycled Kraft Paper', detail: '60-300 GSM. For bags, corrugated boxes and wrapping.' },
  { slug: 'art-paper', name: 'Art Paper', detail: '90-350 GSM, gloss and matte. For brochures, catalogues and calendars.' },
];

// Udhna and Pandesara are where the office is; Sachin GIDC is the one other
// area the business asked to name. Do not add areas without checking with them.
const AREAS = ['Udhna', 'Pandesara GIDC', 'Sachin GIDC'];

const WHY_US = [
  {
    icon: Warehouse,
    title: 'Ready Stock in Surat',
    text: 'Paper and board stocked at Udhna-Pandesara, so local orders do not wait on mill dispatch.',
  },
  {
    icon: Scissors,
    title: 'Cut to Your Size',
    text: 'Sheets and reels cut to the exact size your job needs, with less waste on your side.',
  },
  {
    icon: Truck,
    title: 'Delivery Across Surat & India',
    text: 'Regular delivery to printers and packaging units in Surat, and dispatch across India.',
  },
  {
    icon: Award,
    title: `Trusted Since ${COMPANY_INFO.establishedYear}`,
    text: `${COMPANY_INFO.dealerCount} customers rely on Bright Paper for consistent quality and fair pricing.`,
  },
];

const FAQS = [
  {
    q: 'Where is Bright Paper located in Surat?',
    a: `Our office is at ${COMPANY_INFO.address.street}, ${COMPANY_INFO.address.city} - ${COMPANY_INFO.address.pincode}, in the Udhana-Pandesara industrial area.`,
  },
  {
    q: 'Which paper and board products do you supply?',
    a: 'FBB, SBS board, duplex board, kappa (grey) board, virgin kraft paper, recycled kraft paper and art paper, in a wide range of GSM.',
  },
  {
    q: 'Can you cut paper and board to a custom size?',
    a: 'Yes. We cut sheets and reels to the size you need. Share your size, GSM and quantity and we will send a quote.',
  },
  {
    q: 'Do you deliver outside Surat?',
    a: 'Yes. Along with Surat and nearby industrial areas, we supply customers across India.',
  },
  {
    q: 'What are your business hours?',
    a: `${COMPANY_INFO.businessHours.weekdays}. ${COMPANY_INFO.businessHours.sunday}.`,
  },
];

export default function SuratSupplier() {
  const navigate = useNavigate();

  return (
    <div>
      <Seo {...PAGE_SEO.surat} />
      <section className="relative bg-gradient-to-br from-primary-50 to-white py-16 overflow-hidden">
        <img
          src={backgroundImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-100 blur-[0px] z-0"
        />
        <div className="relative z-10">
          <PageWrapper>
            <SectionHeader
              as="h1"
              title="Paper & Board Supplier in Surat"
              subtitle={`Bright Paper has supplied paper and board to printers, packaging manufacturers and box makers in Surat since ${COMPANY_INFO.establishedYear}.`}
            />
          </PageWrapper>
        </div>
      </section>

      <PageWrapper>
        <section className="py-16">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-lg text-neutral-700 leading-relaxed">
              Looking for a reliable paper supplier near you in Surat? Bright Paper is a super stockist of
              FBB, SBS, duplex board, kraft paper, art paper and kappa board, based in Udhana-Pandesara.
              We keep ready stock, cut sheets and reels to your size, and deliver across Surat and India.
            </p>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-10 text-center">
              Paper & Board We Supply in Surat
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PRODUCTS.map((p) => (
                <Link key={p.slug} to={`/products/${p.slug}`} className="block group">
                  <Card hover className="h-full bg-[#F4FAF1] border-2 border-[#5A8F2E] rounded-2xl" padding="md">
                    <h3 className="text-xl font-bold text-[#5A8F2E] mb-2 group-hover:underline">{p.name}</h3>
                    <p className="text-neutral-600">{p.detail}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-10 text-center">
              Why Surat Businesses Choose Bright Paper
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_US.map((item) => (
                <Card key={item.title} className="bg-white" padding="md">
                  <item.icon className="text-[#F36B2C] mb-4" size={40} />
                  <h3 className="text-lg font-bold text-neutral-900 mb-2">{item.title}</h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">{item.text}</p>
                </Card>
              ))}
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 text-center">
              Areas We Serve
            </h2>
            <p className="text-center text-neutral-600 mb-8 max-w-2xl mx-auto">
              Based in Udhana-Pandesara, we supply printers and packaging units in Surat's industrial areas.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {AREAS.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center bg-[#F4FAF1] text-[#5A8F2E] font-semibold px-4 py-2 rounded-full text-sm"
                >
                  <MapPin size={14} className="mr-1.5" />
                  {area}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-20">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8 text-center">
              Find Us in Udhana-Pandesara, Surat
            </h2>
            <LocationMap />
          </div>

          <div className="mb-20 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8 text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {FAQS.map((f) => (
                <details key={f.q} className="group bg-[#F4FAF1] rounded-xl p-5">
                  <summary className="font-semibold text-neutral-900 cursor-pointer list-none flex justify-between items-center">
                    {f.q}
                    <span className="text-primary text-xl ml-4 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="text-neutral-700 mt-3 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#f4f6f1] to-[#ffffff] rounded-2xl p-8 md:p-12 text-center text-black">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Need Paper or Board in Surat?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Tell us the product, GSM, size and quantity, and we will share current rates and availability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => navigate('/contact')}>
                Get a Quote
              </Button>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center justify-center font-semibold rounded-lg px-8 py-4 text-lg border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all duration-200"
              >
                <Phone size={20} className="mr-2" />
                Call {COMPANY_INFO.phone}
              </a>
            </div>
          </div>
        </section>
      </PageWrapper>
    </div>
  );
}
