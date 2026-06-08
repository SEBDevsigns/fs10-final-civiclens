import { useNavigate } from 'react-router-dom';
import IssueForm from '../components/IssueForm.jsx';
import { createIssue } from '../services/api.js';

export default function CreateIssue() {
  const navigate = useNavigate();

  async function handleCreate(form) {
    console.log(form);
    const issue = await createIssue(form);
    navigate(`/issues/`);
  }

  return (
    <main className="container narrow">
      <h1>Report a Community Issue</h1>
      <IssueForm onSubmit={handleCreate} buttonText="Create Issue" />
    </main>
  );
}
