export default function DoctorCard({ doctor }) {
  return (
    <article className="card doctor-card">
      <img src={doctor.photo || '/placeholders/doctor.svg'} alt={doctor.fullName} className="avatar" />
      <h3>{doctor.fullName}</h3>
      <p className="muted">{doctor.specialty}</p>
      <p>{doctor.bio}</p>
      {doctor.yearsExperience ? <span className="badge">{doctor.yearsExperience}+ ans d'expérience</span> : null}
    </article>
  );
}
