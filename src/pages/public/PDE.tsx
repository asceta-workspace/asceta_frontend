import { useState } from 'react';
import { Link } from 'react-router-dom';

const highlights = [
  { label: 'Duration', value: 'One Academic Session' },
  { label: 'Study Mode', value: 'Physical, Online or Blended' },
  { label: 'Award', value: 'Professional Diploma in Education' },
  { label: 'Payment', value: 'Two Instalments Allowed' },
];

const audiences = [
  'Non-Education Graduates (B.Sc., HND, B.A., B.Eng., etc.) who desire to become professional teachers.',
  'Serving Teachers who do not possess formal teaching qualifications.',
  'Professionals seeking to transition into the education sector.',
  'Individuals interested in obtaining professional teaching certification and licensing.',
  'Technical and vocational teachers without formal professional teaching qualifications.',
];

const reasons = [
  'Fully accredited PDE programme',
  'Experienced academic staff',
  'Blended learning opportunities',
  'Affordable, subsidised tuition',
  'Strong institutional reputation',
  'Convenient study centres',
];

const requirements = [
  'A recognised HND, Bachelor’s degree, or Master’s degree in a relevant field.',
  'Satisfaction of the College’s admission requirements.',
  'Academic certificates and transcripts.',
  'Local Government Area (LGA) identification.',
  'Personal details and any other documents specified by the College.',
];

const courses = [
  'Teaching methods and pedagogy',
  'Educational psychology',
  'Curriculum studies',
  'Educational technology',
  'Other areas of professional teacher training',
];

const steps = [
  {
    title: 'Complete the online application',
    body: 'Fill the ASCETA PDE application form through the College’s online application platform.',
  },
  {
    title: 'Pay the application fee',
    body: 'Pay the prescribed application fee and keep your payment reference for your records.',
  },
  {
    title: 'Submit your documents',
    body: 'Upload or present your academic certificates, transcripts, LGA identification and personal details.',
  },
  {
    title: 'Await admission decision',
    body: 'The School of PDE reviews your application and communicates the outcome to you.',
  },
];

const faqs = [
  {
    q: 'What is the PDE programme?',
    a: 'The Professional Diploma in Education (PDE) is a professional teacher-training programme designed to equip non-education graduates with the knowledge and skills required for effective teaching.',
  },
  {
    q: 'Who is eligible to apply?',
    a: 'HND, Bachelor’s degree, and Master’s degree holders from non-education backgrounds who wish to obtain a professional teaching qualification may apply, subject to the programme’s admission requirements.',
  },
  {
    q: 'What are the admission requirements?',
    a: 'Applicants must possess a recognised HND, Bachelor’s degree, or Master’s degree in a relevant field and satisfy the College’s admission requirements.',
  },
  {
    q: 'How long does the programme last?',
    a: 'The programme runs for one academic year.',
  },
  {
    q: 'Is the programme online, physical, or blended?',
    a: 'The available study options include physical classes, online learning, and blended learning, subject to the College’s approved arrangements.',
  },
  {
    q: 'Can serving teachers apply?',
    a: 'Yes. Serving teachers without formal professional teaching qualifications are welcome to apply. Weekend classes may be available to accommodate their work schedules.',
  },
  {
    q: 'What documents are required for admission?',
    a: 'Applicants may be required to provide their academic certificates, transcripts, Local Government Area (LGA) identification, personal details, and other documents specified by the College.',
  },
  {
    q: 'How do I apply?',
    a: 'Complete your application through the official ASCETA PDE online application platform or visit the College’s Admission Unit or School of PDE for assistance.',
  },
  {
    q: 'How much does the programme cost?',
    a: 'The programme is offered at an affordable, subsidised rate. Applicants should contact the School of PDE for the approved fee schedule.',
  },
  {
    q: 'Can I pay in instalments?',
    a: 'Yes. Approved programme fees may be paid in two instalments, in accordance with the College’s payment guidelines.',
  },
  {
    q: 'What courses will I study?',
    a: 'You will study courses in education, including teaching methods, educational psychology, curriculum studies, educational technology, and other relevant areas of professional teacher training.',
  },
  {
    q: 'Is teaching practice compulsory?',
    a: 'Yes. Teaching practice is a compulsory component of the programme.',
  },
  {
    q: 'Where will I undertake teaching practice?',
    a: 'Teaching practice will take place at an approved school in accordance with the College’s placement arrangements.',
  },
  {
    q: 'How will students be assessed?',
    a: 'Students will be assessed through continuous assessment, attendance, practical activities, teaching practice, and examinations, as applicable.',
  },
  {
    q: 'Will there be examinations?',
    a: 'Yes. Students are required to participate in and pass the prescribed examinations and other assessments.',
  },
  {
    q: 'What certificate will I receive after completing the programme?',
    a: 'Successful candidates will be awarded the Professional Diploma in Education (PDE) by the College, subject to meeting the programme requirements.',
  },
  {
    q: 'Does the PDE qualify me for TRCN registration?',
    a: 'The PDE is intended to support professional teacher qualification. Graduates may apply for Teachers Registration Council of Nigeria (TRCN) registration, subject to the Council’s applicable requirements.',
  },
  {
    q: 'Can PDE graduates further their education?',
    a: 'Yes. Graduates may pursue further studies in Education-related fields, subject to the admission requirements of the institution and programme concerned.',
  },
  {
    q: 'Can technical and vocational teachers apply?',
    a: 'Yes. Technical and vocational teachers without formal professional teaching qualifications are welcome to apply, subject to the admission requirements.',
  },
  {
    q: 'Can I study while working?',
    a: 'Yes. The programme’s study arrangements are intended to accommodate working applicants. Confirm the available class schedule before applying.',
  },
  {
    q: 'Will I have access to a Learning Management System (LMS)?',
    a: 'Yes, subject to the College’s online learning arrangements. The LMS provides access to relevant learning materials and other online learning activities.',
  },
  {
    q: 'What happens if I miss an online class?',
    a: 'Students are expected to meet the programme’s minimum attendance requirement of 75%. Missing classes may affect compliance with this requirement, so students should plan their schedules carefully.',
  },
  {
    q: 'Is academic support available?',
    a: 'Yes. Academic guidance and support are available to students throughout the programme.',
  },
  {
    q: 'What is the application deadline?',
    a: 'The current application deadline is the first week of November 2026, subject to review by College Management. Applicants should check the official ASCETA website for updates.',
  },
  {
    q: 'Who can I contact for further enquiries?',
    a: 'Contact the ASCETA School of PDE or Admission Unit through the official contact details published on the College website.',
  },
];

const PDE = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-br from-asceta-blue to-asceta-dark-blue text-white py-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs uppercase tracking-widest font-semibold text-asceta-gold mb-3">
            Abia State College of Education (Technical), Arochukwu
          </p>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Professional Diploma in Education
          </h1>
          <p className="mt-5 text-base md:text-lg text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Transforming non-education graduates and serving teachers without teaching
            qualifications into professional educators.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <Link
              to="/admission/apply"
              className="bg-asceta-gold hover:bg-asceta-gold-dark text-white font-semibold px-7 py-3 rounded-lg transition-colors"
            >
              Apply Now
            </Link>
            <Link
              to="/contact"
              className="bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-7 py-3 rounded-lg transition-colors"
            >
              Contact the School of PDE
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {highlights.map((item) => (
            <div key={item.label} className="text-center">
              <p className="text-xs uppercase tracking-wider text-gray-500 font-semibold">
                {item.label}
              </p>
              <p className="mt-1 text-sm md:text-base font-bold text-asceta-blue">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="max-w-4xl mx-auto px-6 py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-asceta-blue mb-6">
          About the Programme
        </h2>
        <p className="text-lg text-gray-700 leading-relaxed border-l-4 border-asceta-blue pl-6">
          The Professional Diploma in Education (PDE) is a professional teacher-training
          programme designed to prepare graduates without education qualifications for
          effective classroom teaching and educational leadership. It equips participants
          with modern pedagogical skills and prepares them for professional practice in the
          education sector.
        </p>
      </section>

      {/* Who should apply + Why choose */}
      <section className="bg-gray-50 py-14">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold text-asceta-blue mb-5">Who Should Apply?</h2>
            <ul className="space-y-3">
              {audiences.map((item) => (
                <li key={item} className="flex gap-3 text-gray-700 leading-relaxed">
                  <span className="text-asceta-gold font-bold mt-0.5">&#10003;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-asceta-blue mb-5">Why Choose ASCETA PDE?</h2>
            <ul className="space-y-3">
              {reasons.map((item) => (
                <li key={item} className="flex gap-3 text-gray-700 leading-relaxed">
                  <span className="text-asceta-gold font-bold mt-0.5">&#10003;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Requirements + Courses */}
      <section className="max-w-5xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl font-bold text-asceta-blue mb-5">Admission Requirements</h2>
          <ul className="space-y-3">
            {requirements.map((item) => (
              <li key={item} className="flex gap-3 text-gray-700 leading-relaxed">
                <span className="text-asceta-blue font-bold mt-0.5">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-asceta-blue mb-5">What You Will Study</h2>
          <ul className="space-y-3">
            {courses.map((item) => (
              <li key={item} className="flex gap-3 text-gray-700 leading-relaxed">
                <span className="text-asceta-blue font-bold mt-0.5">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-gray-600 leading-relaxed bg-blue-50 border border-blue-100 rounded-lg p-4">
            Teaching practice is a compulsory component of the programme and takes place at an
            approved school under the College&rsquo;s placement arrangements. Students are
            assessed through continuous assessment, attendance, practical activities, teaching
            practice and examinations.
          </p>
        </div>
      </section>

      {/* How to apply */}
      <section className="bg-asceta-blue text-white py-14">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">How to Apply</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={step.title} className="bg-white/10 border border-white/20 rounded-xl p-5">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-asceta-gold text-white font-bold text-sm">
                  {i + 1}
                </span>
                <h3 className="mt-3 font-bold text-base">{step.title}</h3>
                <p className="mt-2 text-sm text-blue-100 leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/admission/apply"
              className="inline-block bg-asceta-gold hover:bg-asceta-gold-dark text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Start Your Application
            </Link>
          </div>
        </div>
      </section>

      {/* Fees */}
      <section className="max-w-4xl mx-auto px-6 py-14">
        <h2 className="text-2xl md:text-3xl font-bold text-asceta-blue mb-5">Fees</h2>
        <p className="text-gray-700 leading-relaxed">
          The programme is offered at an affordable, subsidised rate. Approved programme fees
          may be paid in two instalments, in accordance with the College&rsquo;s payment
          guidelines. Applicants should contact the School of PDE for the current approved fee
          schedule.
        </p>
      </section>

      {/* FAQ */}
      <section className="bg-gray-50 py-14">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-asceta-blue mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={faq.q} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 hover:bg-gray-50 transition-colors"
                  aria-expanded={openFaq === i}
                >
                  <span className="font-semibold text-gray-800 text-sm md:text-base">{faq.q}</span>
                  <span className="text-asceta-blue font-bold text-lg shrink-0">
                    {openFaq === i ? '−' : '+'}
                  </span>
                </button>
                {openFaq === i && (
                  <p className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-gradient-to-r from-asceta-gold to-asceta-gold-dark rounded-2xl p-8 text-center text-white">
            <h2 className="text-2xl font-bold">Ready to become a professional educator?</h2>
            <p className="mt-3 text-white/90 text-sm md:text-base">
              Applications for the current session close in the first week of November 2026,
              subject to review by College Management.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 justify-center">
              <Link
                to="/admission/apply"
                className="bg-white text-asceta-gold-dark font-semibold px-7 py-3 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Apply Now
              </Link>
              <Link
                to="/contact"
                className="border border-white/60 text-white font-semibold px-7 py-3 rounded-lg hover:bg-white/10 transition-colors"
              >
                Make an Enquiry
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PDE;
