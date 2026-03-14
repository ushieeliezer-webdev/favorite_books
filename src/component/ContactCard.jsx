export default function ContactCard({myName, jobTitle, email}) {
  return (
    <li>
        <h2>{myName}</h2>
        <dl>
            <dt>Job</dt>
            <dd>{jobTitle}</dd>
            <dt>Email</dt>
            <dd>{email}</dd>
        </dl>
    </li>
  )
}
