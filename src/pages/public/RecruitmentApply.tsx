import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

interface EducationRow {
  institution: string;
  qualification: string;
  year: string;
}

interface CertificateRow {
  certificate: string;
  issuing_body: string;
  year: string;
}

interface ExperienceRow {
  organisation: string;
  role: string;
  duration: string;
  responsibilities: string;
}

const nigerianStates = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
  'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo', 'Jigawa',
  'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger',
  'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
  'FCT',
];

const inputClass =
  'mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-asceta-blue focus:border-asceta-blue';
const labelClass = 'block text-sm font-medium text-gray-700';

const RecruitmentApply = () => {
  // Personal information
  const [surname, setSurname] = useState('');
  const [fullName, setFullName] = useState('');
  const [sex, setSex] = useState('');
  const [maritalStatus, setMaritalStatus] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');

  // Origin & address
  const [stateOfOrigin, setStateOfOrigin] = useState('');
  const [localGovernmentArea, setLocalGovernmentArea] = useState('');
  const [permanentHomeAddress, setPermanentHomeAddress] = useState('');

  // Next of kin
  const [nextOfKinName, setNextOfKinName] = useState('');
  const [nextOfKinRelationship, setNextOfKinRelationship] = useState('');
  const [nextOfKinPhone, setNextOfKinPhone] = useState('');
  const [nextOfKinAddress, setNextOfKinAddress] = useState('');

  // Position applied for
  const [staffCategory, setStaffCategory] = useState('');
  const [positionApplied, setPositionApplied] = useState('');
  const [departmentOrSchool, setDepartmentOrSchool] = useState('');
  const [employmentType, setEmploymentType] = useState('');

  // Qualifications & experience
  const [education, setEducation] = useState<EducationRow[]>([
    { institution: '', qualification: '', year: '' },
  ]);
  const [certificates, setCertificates] = useState<CertificateRow[]>([
    { certificate: '', issuing_body: '', year: '' },
  ]);
  const [experience, setExperience] = useState<ExperienceRow[]>([
    { organisation: '', role: '', duration: '', responsibilities: '' },
  ]);
  const [skills, setSkills] = useState('');
  const [publications, setPublications] = useState('');

  // Documents
  const [passportPhoto, setPassportPhoto] = useState<File | null>(null);
  const [cv, setCv] = useState<File | null>(null);
  const [credentials, setCredentials] = useState<File | null>(null);
  const [idDocument, setIdDocument] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({});
  const [submittedId, setSubmittedId] = useState('');

  const updateRow = <T,>(
    rows: T[],
    setRows: (rows: T[]) => void,
    index: number,
    key: keyof T,
    value: string
  ) => {
    const next = [...rows];
    next[index] = { ...next[index], [key]: value } as T;
    setRows(next);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setFieldErrors({});

    try {
      const formData = new FormData();

      formData.append('surname', surname);
      formData.append('full_name', fullName);
      formData.append('sex', sex);
      formData.append('marital_status', maritalStatus);
      formData.append('date_of_birth', dateOfBirth);
      formData.append('phone_number', phoneNumber);
      formData.append('email', email);

      formData.append('state_of_origin', stateOfOrigin);
      formData.append('local_government_area', localGovernmentArea);
      formData.append('permanent_home_address', permanentHomeAddress);

      formData.append('next_of_kin_name', nextOfKinName);
      formData.append('next_of_kin_relationship', nextOfKinRelationship);
      formData.append('next_of_kin_phone', nextOfKinPhone);
      formData.append('next_of_kin_address', nextOfKinAddress);

      formData.append('staff_category', staffCategory);
      formData.append('position_applied', positionApplied);
      if (departmentOrSchool) formData.append('department_or_school', departmentOrSchool);
      if (employmentType) formData.append('employment_type', employmentType);

      // Laravel parses bracket notation into nested arrays.
      education
        .filter((row) => row.institution || row.qualification || row.year)
        .forEach((row, i) => {
          formData.append(`education_history[${i}][institution]`, row.institution);
          formData.append(`education_history[${i}][qualification]`, row.qualification);
          formData.append(`education_history[${i}][year]`, row.year);
        });

      certificates
        .filter((row) => row.certificate || row.issuing_body || row.year)
        .forEach((row, i) => {
          formData.append(`professional_certificates[${i}][certificate]`, row.certificate);
          formData.append(`professional_certificates[${i}][issuing_body]`, row.issuing_body);
          formData.append(`professional_certificates[${i}][year]`, row.year);
        });

      experience
        .filter((row) => row.organisation || row.role || row.duration || row.responsibilities)
        .forEach((row, i) => {
          formData.append(`work_experience[${i}][organisation]`, row.organisation);
          formData.append(`work_experience[${i}][role]`, row.role);
          formData.append(`work_experience[${i}][duration]`, row.duration);
          formData.append(`work_experience[${i}][responsibilities]`, row.responsibilities);
        });

      if (skills) formData.append('skills', skills);
      if (publications) formData.append('publications', publications);

      if (passportPhoto) formData.append('passport_photo', passportPhoto);
      if (cv) formData.append('cv', cv);
      if (credentials) formData.append('credentials', credentials);
      if (idDocument) formData.append('id_document', idDocument);

      const response = await api.post('/recruitment/application/submit', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setSubmittedId(response.data?.application?.application_id || '');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err: any) {
      console.error('Recruitment submission error:', err);

      if (err.response?.data?.errors) {
        setFieldErrors(err.response.data.errors);
      }

      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.message?.includes('Network Error')) {
        setError('Cannot connect to server. Please make sure the backend server is running.');
      } else {
        setError('An error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  if (submittedId) {
    return (
      <div className="min-h-screen bg-gray-50 py-16 px-4">
        <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-10 text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
            <svg className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Application Submitted</h2>
          <p className="text-gray-600 mb-6">
            Your recruitment application has been received. Keep the reference number below.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg py-4 px-6 mb-8">
            <p className="text-sm text-gray-600 mb-1">Application ID</p>
            <p className="text-2xl font-mono font-bold text-asceta-blue">{submittedId}</p>
          </div>
          <Link
            to="/"
            className="inline-block px-6 py-3 rounded-md text-white bg-asceta-blue hover:bg-blue-700"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Recruitment Application Form</h2>
          <p className="mt-2 text-sm text-gray-600">
            Abia State College of Education (Technical), Arochukwu — please fill out all fields accurately
          </p>
        </div>

        <div className="bg-white shadow-lg rounded-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md text-sm">
                {error}
              </div>
            )}

            {/* Personal Information */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>Surname *</label>
                  <input type="text" required value={surname} onChange={(e) => setSurname(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Full Name *</label>
                  <input type="text" required value={fullName} onChange={(e) => setFullName(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Sex *</label>
                  <select required value={sex} onChange={(e) => setSex(e.target.value)} className={inputClass}>
                    <option value="">Select...</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Marital Status *</label>
                  <select required value={maritalStatus} onChange={(e) => setMaritalStatus(e.target.value)} className={inputClass}>
                    <option value="">Select...</option>
                    <option value="single">Single</option>
                    <option value="married">Married</option>
                    <option value="divorced">Divorced</option>
                    <option value="widowed">Widowed</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Date of Birth *</label>
                  <input type="date" required value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Phone Number *</label>
                  <input type="tel" required value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} className={inputClass} />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>Email Address *</label>
                  <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
                  {fieldErrors.email && <p className="mt-1 text-sm text-red-600">{fieldErrors.email[0]}</p>}
                </div>
              </div>
            </div>

            {/* Origin & Address */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Origin & Address</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>State of Origin *</label>
                  <select required value={stateOfOrigin} onChange={(e) => setStateOfOrigin(e.target.value)} className={inputClass}>
                    <option value="">Select...</option>
                    {nigerianStates.map((state) => (
                      <option key={state} value={state}>{state}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Local Government Area *</label>
                  <input type="text" required value={localGovernmentArea} onChange={(e) => setLocalGovernmentArea(e.target.value)} className={inputClass} />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>Permanent Home Address *</label>
                  <textarea required rows={3} value={permanentHomeAddress} onChange={(e) => setPermanentHomeAddress(e.target.value)} className={inputClass} />
                </div>
              </div>
            </div>

            {/* Next of Kin */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Next of Kin</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>Name *</label>
                  <input type="text" required value={nextOfKinName} onChange={(e) => setNextOfKinName(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Relationship *</label>
                  <input type="text" required value={nextOfKinRelationship} onChange={(e) => setNextOfKinRelationship(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Phone Number *</label>
                  <input type="tel" required value={nextOfKinPhone} onChange={(e) => setNextOfKinPhone(e.target.value)} className={inputClass} />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass}>Address *</label>
                  <textarea required rows={2} value={nextOfKinAddress} onChange={(e) => setNextOfKinAddress(e.target.value)} className={inputClass} />
                </div>
              </div>
            </div>

            {/* Position Applied For */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Position Applied For</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>Staff Category *</label>
                  <select required value={staffCategory} onChange={(e) => setStaffCategory(e.target.value)} className={inputClass}>
                    <option value="">Select...</option>
                    <option value="academic">Academic</option>
                    <option value="non_academic">Non-Academic</option>
                    <option value="ad_hoc">Ad-Hoc / Temporary</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass}>Position Applied For *</label>
                  <input type="text" required value={positionApplied} onChange={(e) => setPositionApplied(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Department / School</label>
                  <input type="text" value={departmentOrSchool} onChange={(e) => setDepartmentOrSchool(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Employment Type</label>
                  <select value={employmentType} onChange={(e) => setEmploymentType(e.target.value)} className={inputClass}>
                    <option value="">Select...</option>
                    <option value="full_time">Full-Time</option>
                    <option value="part_time">Part-Time</option>
                    <option value="contract">Contract</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Education History */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Education History</h3>
                <button
                  type="button"
                  onClick={() => setEducation([...education, { institution: '', qualification: '', year: '' }])}
                  className="text-sm font-medium text-asceta-blue hover:underline"
                >
                  + Add another
                </button>
              </div>
              <div className="space-y-4">
                {education.map((row, i) => (
                  <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-4 border border-gray-200 rounded-md p-4">
                    <div>
                      <label className={labelClass}>Institution</label>
                      <input type="text" value={row.institution} onChange={(e) => updateRow(education, setEducation, i, 'institution', e.target.value)} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Qualification</label>
                      <input type="text" value={row.qualification} onChange={(e) => updateRow(education, setEducation, i, 'qualification', e.target.value)} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Year</label>
                      <input type="text" value={row.year} onChange={(e) => updateRow(education, setEducation, i, 'year', e.target.value)} className={inputClass} />
                    </div>
                    {education.length > 1 && (
                      <div className="md:col-span-3 text-right">
                        <button
                          type="button"
                          onClick={() => setEducation(education.filter((_, idx) => idx !== i))}
                          className="text-sm text-red-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Certificates */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Professional Certificates</h3>
                <button
                  type="button"
                  onClick={() => setCertificates([...certificates, { certificate: '', issuing_body: '', year: '' }])}
                  className="text-sm font-medium text-asceta-blue hover:underline"
                >
                  + Add another
                </button>
              </div>
              <div className="space-y-4">
                {certificates.map((row, i) => (
                  <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-4 border border-gray-200 rounded-md p-4">
                    <div>
                      <label className={labelClass}>Certificate</label>
                      <input type="text" value={row.certificate} onChange={(e) => updateRow(certificates, setCertificates, i, 'certificate', e.target.value)} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Issuing Body</label>
                      <input type="text" value={row.issuing_body} onChange={(e) => updateRow(certificates, setCertificates, i, 'issuing_body', e.target.value)} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Year</label>
                      <input type="text" value={row.year} onChange={(e) => updateRow(certificates, setCertificates, i, 'year', e.target.value)} className={inputClass} />
                    </div>
                    {certificates.length > 1 && (
                      <div className="md:col-span-3 text-right">
                        <button
                          type="button"
                          onClick={() => setCertificates(certificates.filter((_, idx) => idx !== i))}
                          className="text-sm text-red-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Work Experience */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Work Experience</h3>
                <button
                  type="button"
                  onClick={() => setExperience([...experience, { organisation: '', role: '', duration: '', responsibilities: '' }])}
                  className="text-sm font-medium text-asceta-blue hover:underline"
                >
                  + Add another
                </button>
              </div>
              <div className="space-y-4">
                {experience.map((row, i) => (
                  <div key={i} className="grid grid-cols-1 md:grid-cols-3 gap-4 border border-gray-200 rounded-md p-4">
                    <div>
                      <label className={labelClass}>Organisation</label>
                      <input type="text" value={row.organisation} onChange={(e) => updateRow(experience, setExperience, i, 'organisation', e.target.value)} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Role</label>
                      <input type="text" value={row.role} onChange={(e) => updateRow(experience, setExperience, i, 'role', e.target.value)} className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Duration</label>
                      <input type="text" value={row.duration} onChange={(e) => updateRow(experience, setExperience, i, 'duration', e.target.value)} className={inputClass} />
                    </div>
                    <div className="md:col-span-3">
                      <label className={labelClass}>Responsibilities</label>
                      <textarea rows={2} value={row.responsibilities} onChange={(e) => updateRow(experience, setExperience, i, 'responsibilities', e.target.value)} className={inputClass} />
                    </div>
                    {experience.length > 1 && (
                      <div className="md:col-span-3 text-right">
                        <button
                          type="button"
                          onClick={() => setExperience(experience.filter((_, idx) => idx !== i))}
                          className="text-sm text-red-600 hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Skills & Publications */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Skills & Publications</h3>
              <div className="space-y-6">
                <div>
                  <label className={labelClass}>Skills</label>
                  <textarea rows={3} value={skills} onChange={(e) => setSkills(e.target.value)} className={inputClass} />
                </div>
                <div>
                  <label className={labelClass}>Publications</label>
                  <textarea rows={3} value={publications} onChange={(e) => setPublications(e.target.value)} className={inputClass} />
                </div>
              </div>
            </div>

            {/* Documents */}
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Documents</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={labelClass}>Passport Photograph</label>
                  <input type="file" accept="image/*" onChange={(e) => setPassportPhoto(e.target.files?.[0] || null)} className={inputClass} />
                  <p className="mt-1 text-xs text-gray-500">Image, max 2 MB</p>
                </div>
                <div>
                  <label className={labelClass}>CV / Resume</label>
                  <input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setCv(e.target.files?.[0] || null)} className={inputClass} />
                  <p className="mt-1 text-xs text-gray-500">PDF or Word, max 5 MB</p>
                </div>
                <div>
                  <label className={labelClass}>Credentials / Certificates</label>
                  <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => setCredentials(e.target.files?.[0] || null)} className={inputClass} />
                  <p className="mt-1 text-xs text-gray-500">PDF or image, max 10 MB</p>
                </div>
                <div>
                  <label className={labelClass}>ID Document</label>
                  <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={(e) => setIdDocument(e.target.files?.[0] || null)} className={inputClass} />
                  <p className="mt-1 text-xs text-gray-500">PDF or image, max 5 MB</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 rounded-md text-white font-medium bg-asceta-blue hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit Application'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RecruitmentApply;
