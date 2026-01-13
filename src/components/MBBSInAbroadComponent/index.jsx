import React, { useState } from "react";
import styles from "./styles.module.css";
import PageBanner from "../PageBanner";
import Modal from "react-responsive-modal";
import ConsultationForm from "../common/ConsultationForm";
import CommonTable from "../CommonTable";
import { FAQComponent } from "../../../pages/faqs";

const MBBSInAbroadComponent = () => {
  const [open, setOpen] = useState(false);

  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);

  const mbbsInAbroadVsIndia = {
    tableName: "MBBS in Abroad Vs. MBBS in India",
    columns: [
      {
        name: "MBBS in Abroad",
      },
      {
        name: "MBBS in India",
      },
    ],
    rows: [
      [
        "Foreign medical universities have a good number of MBBS seats for international students.",
        "Indian medical colleges have a scarcity of MBBS seats.",
      ],
      [
        "Ultramodern infrastructure, technologies, and facilities are available for Indian students.",
        "The infrastructure and technologies in Indian medical colleges are advanced but not at par with medical universities abroad.",
      ],
      [
        "The medical education abroad is more practice-based focusing on enhancing practical skills in medicine of students.",
        "Indian medical colleges focus more on theoretical knowledge of medicine than practical sessions.",
      ],
      [
        "Students of MBBS abroad get to participate in international seminars, conferences, and workshops to widen their knowledge of medicine.",
        "Students of MBBS in India do not get international exposure like the students of MBBS abroad.",
      ],
      [
        "Simulation-based training of students is imparted in every foreign medical university.",
        "Simulation-based training is a new concept and not all colleges in India have this technology.",
      ],
      [
        "Multicultural environment at all foreign medical universities due to the presence of students from different countries.",
        "Indian medical colleges do have any strength of international students.",
      ],
      [
        "No donations are required for admissions in case of MBBS in abroad.",
        "Heavy capitation fees are required for admission in Indian Private Medical Colleges.",
      ],
      [
        "Admission in MBBS abroad is possible with passing NEET score.",
        "Admission is only possible with high NEET scores.",
      ],
      [
        "The entire MBBS course fees range between INR 15 to 60 lakhs.",
        "The MBBS course fee for government colleges is up to INR 10 lakhs and private medical colleges up to INR 80 lakhs.",
      ],
      [
        "The teacher and student ratio in classrooms is excellent to give equal attention to all students.",
        "The classrooms are large in size with over 100 students in each.",
      ],
      [
        "Students can learn a second language during their MBBS abroad.",
        "This is not possible in the case of MBBS in India.",
      ],
      [
        "The foreign medical universities have global recognition.",
        "Not all medical colleges in India are globally recognized.",
      ],
    ],
  };
  const countryWiseFees = {
    tableName: "Average Fees For MBBS Abroad - Country-wise",
    columns: [
      {
        name: "MBBS in Abroad",
      },
      {
        name: "MBBS in India",
      },
    ],
    rows: [
      ["MBBS in Russia", "INR 15 Lakhs- 50 Lakhs"],
      ["MBBS in Bangladesh", "INR 25 Lakhs - 35 Lakh"],
      ["MBBS in Americas", "INR 30 Lakhs- 60 Lakhs"],
      ["MBBS in Kyrgyzstan", "INR 18 Lakhs -32 lakhs"],
      ["MBBS in Armenia", "INR 18 Lakhs - 25 Lakh"],
      ["MBBS in Georgia", "INR 30 Lakhs- 50 Lakhs"],
      ["MBBS in Kazakhstan", "INR 15 Lakhs - 20 lakh"],
      ["MBBS in China", "INR 25 Lakhs - 30 Lakhs"],
      ["MBBS in Belarus", "INR 20 Lakhs - 25 Lakhs"],
      ["MBBS in Philippines", "INR 25 Lakhs - 30 Lakhs"],
      ["MBBS in Ukraine", "INR 26 Lakhs- 40 Lakhs"],
    ],
  };
  const medicalExam = {
    tableName: "",
    columns: [
      {
        name: "Medical Licensure Exam",
      },
      {
        name: "Country",
      },
    ],
    rows: [
      [
        "United States Medical Licensing Examination (USMLE)",
        "United States of America",
      ],
      ["AMC MCQ Exam", "Australia"],
      ["Medical Council of Canada (MCC) -  LMCC QE Exam", "Canada"],
      ["FMGE/ National Exit Test (NExT)", "India"],
      ["GMC PLAB EXAM", "United Kingdom"],
    ],
  };

  return (
    <div className={styles.container}>
      <PageBanner
        pageName={`MBBS Abroad for Indian Students: Top countries, Exams, Admission process, Requirement`}
      />
      <section className="blog-details-area py-4 my-4">
        <div className="container py-md-4">
          <div className="row">
            <div className="col-lg-8">
              <div className="blog-details-wrap">
                <div className={styles.description}>
                  <div>
                    <h2>
                      Study MBBS Abroad: Eligibility, Colleges, Fees, and Exams
                    </h2>
                    <p>
                      MBBS abroad is rapidly becoming a top choice for Indian
                      students aspiring to become successful doctors of the
                      highest international repute. The lack of opportunities in
                      India due to high competition and limited MBBS seats urges
                      thousands of Indian students to enroll for MBBS abroad.
                      Russia, Bangladesh, and Americas, or Caribbean countries,
                      are the best destinations to study MBBS abroad for Indian
                      students. On an average, at present, there are over 10,000
                      Indian students in Russia, more than 7,000 in Bangladesh,
                      and almost 100 in Guyana and Barbados (Caribbean).
                    </p>
                    <p>
                      The top medical universities abroad are well-known for
                      their high-quality medical education, modern teaching
                      methods, excellent infrastructural facilities,
                      well-furnished hostel accommodation, English medical
                      curriculum, globally valid medical degree, and so much
                      more. The fee structure of MBBS abroad for Indian students
                      starts at INR 3 - 6 lakhs a year, including hostel and
                      mess charges. Enroll in the top foreign medical
                      universities and start your MBBS journey for a successful
                      medical career ahead in the country of your choice.
                    </p>
                  </div>
                  <div>
                    <h2>Requirement for MBBS Abroad for Indian Students</h2>
                    <p>
                      The admission requirements for Indian students to apply
                      for MBBS in abroad are formulated by the National Medical
                      Commission. Any Indian student interested in studying MBBS
                      abroad have to fulfill the following eligibility criteria
                      of NMC:
                    </p>
                    <ol type="1">
                      <li>
                        <strong>Academic requirement:</strong> The candidate
                        must have passed 10+2 from a recognized board with an
                        aggregate 50% in PCB subjects. For reserved category
                        candidates (SC/ST/OBC), the aggregate score is 40%.{" "}
                      </li>
                      <li>
                        <strong>Age requirement:</strong> The age of the
                        candidate must be 17 years or more as on 31st December
                        in the admission year.
                      </li>
                      <li>
                        <strong>NEET requirement:</strong> The candidate must
                        have qualified the NEET UG exam and has a valid NEET
                        scorecard.
                      </li>
                    </ol>
                  </div>
                  <div>
                    <h2>Entrance Exam To Study MBBS Abroad</h2>
                    <p>
                      Any Indian student who wants to study MBBS abroad must
                      qualify the National Eligibility-cum-Entrance Test (NEET)
                      at the undergraduate level. In March 2019, the Medical
                      Council of India (MCI) passed an order stating that the
                      National Eligibility-cum-Entrance Test (NEET) will be
                      compulsory for Indian students. This is the basic and
                      mandatory requirement to apply for MBBS in abroad for
                      Indian students in countries like Russia, Bangladesh,
                      Caribbean Islands, Armenia, Kyrgyzstan, etc.{" "}
                    </p>
                    <p>
                      Apart from NEET, candidates planning to study MBBS abroad
                      also have to sit for the English proficiency tests like
                      IELTS and TOEFL to prove their efficiency in speaking and
                      understanding of the English language. Not all popular
                      countries for MBBS in abroad like Russia, Bangladesh, and
                      Americas demand these entrance exams for admission and
                      Indian students can simply take admission in foreign
                      medical universities on the basis of their 12th and NEET
                      scores.
                    </p>
                  </div>
                  <div>
                    <h2>Admission Process For Studying MBBS Abroad</h2>
                    <p>
                      The admission process for MBBS abroad for Indian students
                      is based on their aggregate marks in PCB subjects in Class
                      12th and NEET score. The admission in foreign medical
                      universities is granted on merit-basis.
                    </p>
                    <p>
                      Here is the stepwise common procedure for Indian students
                      for MBBS abroad:
                    </p>

                    <ol type="1">
                      <li>
                        <strong>Step 1:</strong> Select your medical university
                        in your preferred destination.
                      </li>
                      <li>
                        <strong>Step 2:</strong> Fill out the application form
                        with the required information.
                      </li>
                      <li>
                        <strong>Step 3:</strong> Attach the necessary documents
                        with your application form before submitting it.
                      </li>
                      <li>
                        <strong>Step 4:</strong> Receive the admission letter
                        from the university.
                      </li>
                      <li>
                        <strong>Step 5:</strong> Submit your original passport
                        and required documents to apply for your student visa.
                      </li>
                      <li>
                        <strong>Step 6:</strong> Pay your first year tuition
                        fees.
                      </li>
                      <li>
                        <strong>Step 7:</strong> Prepare your luggage for your
                        MBBS abroad.
                      </li>
                      <li>
                        <strong>Step 8:</strong> Board your flights to your MBBS
                        destination.
                      </li>
                    </ol>
                  </div>
                  <div>
                    <h2>Documents Required For MBBS Admission Abroad</h2>
                    <p>
                      Any Indian student who wants to study MBBS abroad has to
                      submit the following documents while making the
                      application for admission in foreign medical universities.
                    </p>
                    <ol type="1">
                      <li>
                        1. Scanned copies of 10th and 12th marksheets and pass
                        certificates
                      </li>
                      <li>2. Admission letter</li>
                      <li>3. Birth certificate</li>
                      <li>4. Medical certificate with HIV report</li>
                      <li>5. Colored passport-sized photographs</li>
                      <li>6. Caste certificate (optional)</li>
                      <li>7. Student visa</li>
                      <li>8. Valid passport with 1-year validity</li>
                      <li>9. NEET scorecard</li>
                      <li>10. Air tickets</li>
                    </ol>
                    <p>
                      Most of the countries ask for the translated copies of the
                      above-mentioned documents in their national language to
                      process the admissions.
                    </p>
                  </div>
                  <div>
                    <CommonTable
                      tableData={mbbsInAbroadVsIndia}
                      striped={true}
                    />
                  </div>
                  <div>
                    <h2>Top Countries for MBBS Abroad for Indian Students</h2>
                    <p>
                      Top Countries for MBBS Abroad for Indian Students After
                      the popularity of MBBS abroad among medical aspirants as
                      an option to fulfill their dream of becoming excellent
                      doctors, many countries emerged as the best countries for
                      MBBS abroad for Indian students. The top 3 countries to
                      study medicine in other countries for Indian students are:
                    </p>
                    <div>
                      <h4 className="d-flex align-items-center">
                        <img
                          src="https://www.ruseducation.in/wp-content/uploads/2022/11/Russia-_1_.webp"
                          width="50px"
                          alt=""
                          className="mr-2"
                        />
                        MBBS in Russia
                      </h4>
                      <p>
                        MBBS in Russia has always been a top choice for Indian
                        students aspiring to have a successful medical career.
                        Medical education in Russia is subsidized for
                        international students, making MBBS fees in Russia
                        extremely affordable. The medical universities in Russia
                        are well-known for excellent infrastructure facilities,
                        world-class medical education, highly qualified faculty
                        members, comfortable student accommodation and mess
                        facilities, and innovative technologies. At present,
                        there are more than 10,000 Indian students studying MBBS
                        in Russia.{" "}
                      </p>
                      <ol>
                        <li>
                          - <strong>Duration of the course:</strong> 5.8 years
                          (includes one year of training)
                        </li>
                        <li>
                          - <strong>Eligibility:</strong> Passed 10+2 with PCB
                          (50% for Indian students) and NEET Exam
                        </li>
                        <li>
                          - <strong>University recognitions:</strong> NMC
                          (erstwhile MCI), WDOMS, ECFMG, FAIMER, and Ministry of
                          Education, Russia
                        </li>
                        <li>
                          - <strong>IELTS & TOEFL:</strong> Not required
                        </li>
                        <li>
                          - <strong>Medium of teaching:</strong> English
                        </li>
                        <li>
                          - <strong>Average MBBS fees:</strong> INR 15 Lakhs ~
                          INR 50 Lakhs
                        </li>
                        <li>
                          - <strong>Cost of living in Russia:</strong> INR
                          12,000/ month
                        </li>
                        <li>
                          - <strong>Admission intake:</strong> September
                        </li>
                      </ol>
                    </div>
                    <div>
                      <h4 className="d-flex align-items-center">
                        <img
                          src="https://www.ruseducation.in/wp-content/uploads/2022/11/Bangladesh-_1_.webp"
                          width="50px"
                          alt=""
                          className="mr-2"
                        />
                        MBBS in Bangladesh
                      </h4>
                      <p>
                        Bangladesh is one of the best countries to study MBBS
                        abroad for Indian students for its highest FMGE passing
                        percentage. MBBS in Bangladesh makes a top choice for
                        Indian students for its similarities in medical
                        curriculum to India. There are over 13 medical colleges
                        in Bangladesh that are recognized by the National
                        Medical Commission for their remarkable quality of
                        medical education, infrastructure, clinical exposure,
                        and affordable MBBS fees. The medical degrees of the
                        Bangladesh medical colleges are valid across the globe
                        and their medical graduates can practice medicine in any
                        country after clearing the medical licensing exams of
                        that country.
                      </p>
                      <ol>
                        <li>
                          - <strong>Duration of the course:</strong> 6 (Includes
                          1 year of internship)
                        </li>
                        <li>
                          - <strong>Eligibility:</strong> Passed 10+2 with PCB
                          (60% for Indian students) and NEET Exam
                        </li>
                        <li>
                          - <strong>Recognitions: </strong>NMC (erstwhile MCI),
                          ECFMG, FAIMER, WDOMS, IMED, BMDC
                        </li>
                        <li>
                          - <strong>IELTS/TOFEL:</strong> Not required
                        </li>
                        <li>
                          - <strong>Medium of teaching:</strong> English
                        </li>
                        <li>
                          - <strong>Average MBBS fees:</strong> INR 25 Lakhs -
                          INR 35 Lakhs
                        </li>
                        <li>
                          - <strong>Cost of living in Bangladesh:</strong> INR
                          10,000/ month
                        </li>
                        <li>
                          - <strong>Admission intake:</strong> January/February
                        </li>
                      </ol>
                    </div>
                    <div>
                      <h4 className="d-flex align-items-center">
                        <img
                          src="https://www.ruseducation.in/wp-content/uploads/2022/11/caribbean.webp"
                          width="50px"
                          alt=""
                          className="mr-2"
                        />
                        MBBS in Americas
                      </h4>
                      <p>
                        Americas or Caribbean Islands is one of the top
                        destinations to study MBBS abroad for Indian students
                        for its top-tier medical education on a US-based
                        education system. The medical schools in Caribbean
                        Islands are well-known among international students for
                        their educational and facility infrastructures,
                        innovative technologies, well-educated and experienced
                        faculty members, etc. Guyana and Barbados are two top
                        destinations to study MBBS in Americas.
                      </p>
                      <ol>
                        <li>
                          - <strong>Duration of the course:</strong> 5 years
                        </li>
                        <li>
                          - <strong>Eligibility:</strong> Minimum 50% aggregate
                          score in PCB subjects and qualifying NEET score
                        </li>
                        <li>
                          - <strong>Recognitions and Accreditations:</strong>{" "}
                          NMC (MCI), ECFMG, FAIMER, WDOMS
                        </li>
                        <li>
                          - <strong>IELTS/TOFEL:</strong> Not required
                        </li>
                        <li>
                          - <strong>Medium of teaching:</strong> English
                        </li>
                        <li>
                          - <strong>Average MD/MBBS fees:</strong> INR 30 Lakhs-
                          60 Lakhs
                        </li>
                        <li>
                          - <strong>Cost of living:</strong> $200 to $300 per
                          month
                        </li>
                        <li>
                          - <strong>Admission intake:</strong> January, May &
                          September
                        </li>
                      </ol>
                    </div>
                  </div>
                  <div>
                    <CommonTable
                      tableData={countryWiseFees}
                      table
                      striped={true}
                    />
                  </div>
                  <div>
                    <h2>Jobs And Career Scopes After Studying MBBS Abroad</h2>
                    <p>
                      There is no shortage of opportunities for medical
                      graduates after MBBS abroad. Nowadays, there are various
                      career options available with new doctors from abroad.
                      They can either join the healthcare sectors of their
                      countries or consider the following career scopes after
                      MBBS abroad:
                    </p>
                    <ul>
                      <li>- Hospital management</li>
                      <li>- Medical-Legal Advisors</li>
                      <li>- Medical Tourism</li>
                      <li>- Sports Medicine</li>
                      <li>- Medical Journalism & Medical Writing</li>
                      <li>- Medical Teacher/Professor</li>
                      <li>- Health Informatics & Analytics</li>
                      <li>- Clinical Forensic Medical Examiner</li>
                    </ul>
                  </div>
                  <div>
                    <h2>Disadvantages of Studying MBBS Abroad</h2>
                    <p>
                      The incredible opportunities awaiting medical aspirants
                      during MBBS abroad can never be questioned. However, there
                      are some challenges faced by Indian students during their
                      stay in another country for their medical education.
                    </p>
                    <ol type="1">
                      <li>
                        - Barriers in communication as every country has its own
                        mother language.
                      </li>
                      <li>
                        - Passing the FMGE exam to practice medicine in India
                      </li>
                      <li>
                        - Differences in the cultures and traditions of India
                        and new country.
                      </li>
                      <li>- Different and adverse climatic conditions</li>
                      <li>
                        - Clearing English proficiency tests like IELTS and
                        TOEFL in some countries.
                      </li>
                      <li>- Feeling of homesickness</li>
                    </ol>
                  </div>
                  <div>
                    <h2>Medical Licensing Exam After MBBS Abroad</h2>
                    <p>
                      The ultimate goal of any medical student after MBBS abroad
                      is to appear for the medical licensing exams of countries
                      where they would like to practice medicine. Almost all the
                      medical universities in abroad provide coaching for
                      various medical licensure exams to their students. The
                      purpose of such exams includes:
                    </p>
                    <ol>
                      <li>
                        Monitor and control the quality of healthcare of a
                        country.
                      </li>
                      <li>
                        Evaluate medical knowledge and skills of medical
                        graduates.
                      </li>
                      <li>
                        Check the compatibility of the existing medical
                        infrastructure of a country.
                      </li>
                    </ol>
                    <p>
                      Some most popular medical licensure exams of most opted
                      countries for practice of medicine.
                    </p>
                    <CommonTable tableData={medicalExam} striped={true} />
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="blog-sidebar">
                <section className="contact-form-area">
                  <form
                    onSubmit={(e) => e.preventDefault()}
                    id="contact-form"
                    className={`${styles.contactForm} contact-form`}
                    name="contact-form"
                    action="#"
                    method="post"
                  >
                    <h4 className="mb-4">Get Free Counselling</h4>
                    <div className="form-group">
                      <input
                        type="text"
                        id="full-name"
                        name="full-name"
                        className="form-control"
                        defaultValue=""
                        placeholder="Full Name"
                        required=""
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="email"
                        id="email-address"
                        name="email"
                        className="form-control"
                        defaultValue=""
                        placeholder="Email Address"
                        required=""
                      />
                    </div>
                    <div className="form-group">
                      <input
                        type="text"
                        id="phone"
                        name="phone"
                        className="form-control"
                        defaultValue=""
                        placeholder="Phone Number"
                        required=""
                      />
                    </div>
                    <div className="form-group text-center mb-0">
                      <button type="submit" className="theme-btn">
                        SUBMIT NOW
                      </button>
                    </div>
                  </form>
                </section>
              </div>
            </div>
          </div>
          <FAQComponent />
        </div>
        <Modal
          open={open}
          onClose={onCloseModal}
          styles={{
            modal: {
              maxWidth: "1100px",
              width: "90%",
              padding: "unset",
              borderRadius: "8px",
            },
            overlay: {
              background: "rgba(0, 0, 0, 0.5)",
            },
            closeButton: {
              background: "transparent",
            },
          }}
          center
        >
          <ConsultationForm handleClose={onCloseModal} />
        </Modal>
      </section>
    </div>
  );
};

export default MBBSInAbroadComponent;
