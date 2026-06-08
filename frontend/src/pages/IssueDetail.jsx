import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteIssue, getIssueByIdLookUps, getOneCategory, getOneStatus, getCurrentUser } from '../services/api.js';


export default function IssueDetail() {
  let issueData, categoryData, statusData, curUser = '';
  const { id } = useParams();
  const navigate = useNavigate();
  const [issue, setIssue] = useState([]);
  const [category, setCategory] = useState([]);
  const [status, setStatus] = useState([]);
  const [currentUser, setCurrentUser] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadIssue() {
      try {

        // issueData = await getIssue(id);
        issueData = await getIssueByIdLookUps(id);
        // console.log(issueData);
        setIssue(issueData);

        categoryData = await getOneCategory(issueData.fk_categoryId);
        // console.log(categoryData);
        setCategory(categoryData);

        statusData = await getOneStatus(issueData.fk_statusId);
        // console.log(statusData);
        setStatus(statusData);

        curUser = await getCurrentUser();
        setCurrentUser(curUser);
        // setStatus(await getOneStatus(issueData.fk_statusId));

      } catch (err) {
        setError(err.message);
      }
    }
    loadIssue();
  }, [id]);

  async function handleDelete() {
    if (!confirm('Delete this issue?')) return;
    try {
      await deleteIssue(id);
      navigate('/issues');
    } catch (err) {
      alert(err.message);
    }
  }

  if (error) return <main className="container"><p className="error">{error}</p></main>;
  if (!issue) return <main className="container"><p>Loading...</p></main>;

  return (
    <main className="container narrow">
      <article className="card detail">
        <h1>{issue.title}</h1>
        <div className="badges">
          <span>{category.c_type}</span>
          <span>{status.s_type}</span>
        </div>
        <p>{issue.description}</p>
        <p className="meta">Votes: {issue.votes}</p>
        <p className="meta">Reported by: {issue.user?.fullName || 'Unknown'}</p>
        <p className="meta">Updated: {new Date(issue.updatedAt).toLocaleString()}</p>
        {/* <Link to="/issues">Back</Link> */}
        {(!currentUser || currentUser.id !== issue?.fk_userId) &&
          (<Link to="/issues">Back to List of Issues</Link>)
        }

        {(currentUser && currentUser.id === issue?.fk_userId) && (
          <div className="actions">
            <Link to="/issues">Back to Issues List</Link>
            <Link to={`/issues/${issue.id}/edit`}>✏️ Edit</Link>
            <button onClick={handleDelete}>🗑️ Delete</button>
          </div>
        )}


      </article>
    </main>
  );
}
