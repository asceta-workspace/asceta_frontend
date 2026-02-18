import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const Leadership = () => {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', 'Visitor', 'Supervisory Ministry', 'Management', 'Sug'];

  useEffect(() => {
    const category = searchParams.get('category');
    if (category && categories.includes(category)) {
      setSelectedCategory(category);
    } else {
      setSelectedCategory('Management');
    }
  }, [searchParams]);



  const leadership = [
    {
      name: 'Professor Idowu Obukohwo Eluwa',
      position: 'Provost',
      image: '/images/provost_idowu.png',
      bio: `Professor Idowu Obukohwo Eluwa, Provost of ASCETA, hails from Abia State and holds degrees in Mathematics Education and Educational Measurement and Evaluation (B.Sc., M.Ed., PhD) from the University of Calabar. She began her career teaching Mathematics and Further Mathematics before moving fully into higher education. Currently an Associate Professor at Michael Okpara University of Agriculture, Umudike, she has also served as Acting Head of the Department of Science Education. Her research focuses on innovative teaching-learning strategies, sustainable education practices, and advancing socio-economic development through education. She has authored and co-authored over 40 publications, and is an active member of national and international associations such as ASSEREN, OWSD, STAN, and ISDS (Japan). Beyond academia, Dr. Eluwa is a mentor and advocate for women in leadership, leading initiatives that encourage women's participation in governance and education. Known for critical thinking, innovation, and discipline, she exemplifies ASCETA's commitment to producing highly skilled, ethical, and forward-thinking educators.`,
      email: 'provost@asceta.edu.ng',
      alternateEmail: 'idowueluwa@gmail.com',
      category: 'Management',
    },
    {
      name: 'Dr. Abdulkaarim Jibril',
      position: 'Deputy Provost',
      image: '/images/deputy_provost_jibril.jpg',
      bio: `Dr. Abdulkaarim Jibril was born on 28th Feburuary, 1968 in Tudun-wada Zaria, Zaria local government of Kaduna State, Nigeria. He attended Nurul-Huda Primary School in Tudun-wada and then moved to Alhuda-huda College all in Zaria local government. Dr Abdulkaarim Jibril attended College of Arts and Science (CAS) now Kaduna State Polytechnic and latter proceeded to Ahmadu Bello University, Zaria, where he bagged first degree in Physics in 1998. Upon completion of his first degree he was posted to Abia State for youth service where he taught in Comprehensive Secondary School, Itumbauzo Bende Local government of Abia State. Dr. Abdulkarim Jibril received second best NYSC award in 1999 upon completing his youth service. He was then posted to Ministry of Education and then finally to Abia State College of Education (Technical) Arochukwu(ASETA)in 2000.

In ASCETA, Dr. Abdulkarim Jibril started his academic career as assistant lecturer in 2000. Through hard work and dedication, he was promoted to the ranks of lecturer III, lecturer II, lecturer I, senior lecturer, principal lecturer and finally chief lecturer in 2024.While in ASCETA, Dr. Abdulkarim Jibril attended Imo State university where he obtained post graduate diploma in education and masters in educational administration. He then moved to University of Nigeria Nsukka, Enugu State where he received masters degree and doctorate degree in technical education (electrical/electronic technology) in 2017.

In the area of academic publications, Dr. Abdulkarim, authored and co-authored nine textbooks, has 15 book chapter contributions and 30 journals. On administrative aspect, Dr. Abdulkarim held the offices of head of department of electrical/electronics, dean school of technical education, director, skill acquisition and entrepreneurship, director, academic planning, deputy Provost and finally acting Provost in 2025.`,
      email: 'deputyprovost@asceta.edu.ng',
      category: 'Management',
    },
    // {
    //   name: 'Bldr. Dr. Kingsley O. Igboko MNIB',
    //   position: 'Dean, School of Technical Education',
    //   image: '/images/king_dean.png',
    //   bio: `Bldr. Dr. Kingsley O. Igboko is the Dean of Technical Education at ASCETA. He holds NCE, B.Sc, M.Ed, and Ph.D degrees. He is a Corporate Member of the Nigerian Institute of Building (NIOB), a Registered Builder with the Council of Registered Builders of Nigeria (CORBON), a Member of the Association of Vocational and Technical Educators of Nigeria (AVTEN), and a Member of the Teachers Registration Council of Nigeria (TRCN).`,
    //   email: 'dean.technical@asceta.edu.ng',
    // },
    {
      name: 'Dr. Ndidi Anyatonwu',
      position: 'Registrar',
      image: '/images/registrar.jpeg',
      bio: `Dr. Ndidi Anyatonwu is the Registrar of Abia State College of Education (Technical), Arochukwu.

Academic Qualifications:
• Ph.D Educational Administration and Planning, Abia State University Uturu (2018)
• M.Ed Educational Administration and Planning, Abia State University Uturu (2014)
• B.Ed Educational Management and Planning, Abia State University Uturu (2006)
• NCE Education Computer Economics, Abia State College of Education (Technical), Arochukwu (2002)
• Girls' Secondary School, Umuahia, Abia State (1997)
• College of Education Demonstration Primary School Owerri, Imo State (1991)

Dr. Ndidi Anyatonwu, a seasoned Administrator, has served Abia State College of Education (Technical), Arochukwu, since 2003, holding various leadership positions:
• Registrar (2025 – Present)
• Acting Registrar (2024 – 2025)
• Coordinator, Demonstration School (2022 – 2025)
• Dean, Students' Affairs (2019 – 2021)
• Acting Registrar (2018 – 2019)
• Director, General Studies in Education (2018 – 2019)
• Head of Department, Primary Education/Early Childhood Education (2017 – 2021)

Areas of Expertise:
• Educational Leadership and Management
• Strategic Planning and Implementation
• Human Resource Development and Management`,
      email: 'registrar@asceta.edu.ng',
      category: 'Management',
    },
    {
      name: 'Usuka, Enweremadu, Isaac, CLN, FCAI, Ph.D',
      position: 'College Librarian',
      image: '/images/librarian_main.jpeg',
      bio: `Usuka, E, Isaac is a Certified Librarian in Nigeria (CLN) by the Librarians' Registration Council of Nigeria, Member, Nigerian Library Association, and Fellow, Institute of Corporate Administration (FCAI). He has a Doctorate and a Master's degree in Library and Information Science from the University of Nigeria, Nsukka. A Bachelor's degree in Library and Information Science from Abia State University, Uturu. He has a special interest in library organisation, library aesthetics, digital library services, user satisfaction, and job performance. He has been published in national and international journals and is widely cited. He has contributed chapters to books.
Dr Isaac is an Editorial Board Member of the American Journal of Information Science and Technology. He is listed on the Web of Science for his scholarly reviews. He has been a classroom teacher, public librarian, school librarian, and special librarian in various Institutions. Dr Isaac is the College Librarian of Abia State College of Education (Technica), Arochukwu. He has participated in several webinars, workshops, seminars, and conferences domestically and abroad.`,
      email: 'librarian@asceta.edu.ng',
      category: 'Management',
    },
    {
      name: 'Dr. Alex Otti',
      position: 'Visitor (Governor of Abia State)',
      image: '/images/Alex-Otti-of-Abia-1.png',
      bio: `Dr. Alex Otti is the Governor of Abia State. As the Visitor to ASCETA, he oversees the institution's governance and ensures alignment with state educational policies. His leadership focuses on promoting quality education and institutional development in Abia State.`,
      email: 'governor@abiastate.gov.ng',
      category: 'Visitor',
    },
    {
      name: 'Professor Uche Eme-Uche',
      position: 'Honorable Commissioner, Ministry of Tertiary Education',
      image: '/images/SUPERVISORY.jpeg',
      bio: `Professor Uche Eme-Uche serves as the Honorable Commissioner for Tertiary Education in Abia State. As the Supervisory Ministry representative, he oversees the governance and development of tertiary institutions including ASCETA, ensuring alignment with state educational policies and standards.`,
      email: 'commissioner.tertiary@abiastate.gov.ng',
      category: 'Supervisory Ministry',
    },
    // {
    //   name: 'DR. Paul Anyaogu',
    //   position: 'Dean, School of Arts and Social Sciences / College Ag. Registrar',
    //   image: '/images/dr_paul.png',
    //   bio: `DR. Paul Anyaogu serves as both the Dean of the School of Arts and Social Sciences and the Acting Registrar of ASCETA. He brings extensive experience in academic administration and educational leadership to his dual roles.`,
    //   email: 'dean.arts@asceta.edu.ng',
    // },
  ];

  const filtered = selectedCategory === 'All' ? leadership : leadership.filter((l) => l.category === selectedCategory);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        {selectedCategory === 'Visitor' ? 'LEADERSHIP / VISITOR' : 'Leadership'}
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        Meet the dedicated leadership team guiding ASCETA towards excellence in teacher education
        and technical training.
      </p>

      <div className="space-y-16">
        {filtered.length === 0 ? (
          <p className="text-gray-600">No entries for {selectedCategory}.</p>
        ) : (
          filtered.map((leader, index) => (
            <div
              key={index}
              className={`flex flex-col ${index === 0 ? 'md:flex-row' : 'md:flex-row'} gap-8 items-start`}
            >
              <div className="flex-shrink-0">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="w-64 h-80 object-cover rounded-lg shadow-lg"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://via.placeholder.com/400x500?text=' + encodeURIComponent(leader.name);
                  }}
                />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">{leader.name}</h2>
                <p className="text-xl text-asceta-blue font-semibold mb-4">{leader.position}</p>
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed mb-4">{leader.bio}</p>
                </div>
                <div className="mt-4">
                  <p className="text-gray-600">
                    <strong>Email:</strong>{' '}
                    <a href={`mailto:${leader.email}`} className="text-asceta-blue hover:underline">
                      {leader.email}
                    </a>
                  </p>
                  {leader.alternateEmail && (
                    <p className="text-gray-600">
                      <strong>Alternate Email:</strong>{' '}
                      <a href={`mailto:${leader.alternateEmail}`} className="text-asceta-blue hover:underline">
                        {leader.alternateEmail}
                      </a>
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Leadership;

