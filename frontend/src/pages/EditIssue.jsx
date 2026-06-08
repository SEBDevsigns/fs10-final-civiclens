import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import IssueForm from '../components/IssueForm.jsx';
import { getIssue, updateIssue, getCurrentUser } from '../services/api.js';

export default function EditIssue() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [issue, setIssue] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadIssue() {
      try {
        const curUser = getCurrentUser();
        const data = await getIssue(id);
        if (data.fk_userId !== curUser.id) {
          setError('You can only edit your own issues. This is from EditIssue.jsx');
          return;
        }
        setIssue(data);
      } catch (err) {
        setError(err.message);
      }
    }
    loadIssue();
  }, [id]);

  async function handleUpdate(form) {
    // console.log(form);
    // console.log(id);
    await updateIssue(id, form);

    navigate(`/issues/${id}`);
  }

  if (error) return <main className="container"><p className="error">{error}</p></main>;
  if (!issue) return <main className="container"><p>Loading...</p></main>;

  return (
    <main className="container narrow">
      <h1>Edit Issue</h1>
      <IssueForm initialValues={issue} onSubmit={handleUpdate} buttonText="Save Changes" />
    </main>
  );
}
