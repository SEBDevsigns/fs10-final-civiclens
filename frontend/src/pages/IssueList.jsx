import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ListRestart, FilePlusCorner } from 'lucide-react';
import { deleteIssue, getAllIssues, getCurrentUser, getAllCategories, getAllStatuses } from '../services/api.js';
import SelectList from '../components/SelectList.jsx';

export default function IssueList() {


  const [currentUser, setCurrentUser] = useState({});

  const [issues, setIssues] = useState([]);
  const [categories, setCategories] = useState([]);
  const [statuses, setStatus] = useState([]);

  const [filters, setFilters] = useState({ category: '', status: '' });

  const [error, setError] = useState('');




  async function initLoadItems() {
    try {

      setError('');
      let issueAllData = await getAllIssues();
      setIssues(issueAllData);

      issueAllData.length !== 0 ? '' : setError('It appears there are NO Issues reported to CivicLens, yet?!?');

      let curUser = getCurrentUser();
      setCurrentUser(curUser);

      let categoryData = await getAllCategories();
      setCategories(categoryData);

      let statusData = await getAllStatuses();
      setStatus(statusData);


    } catch (err) {
      setError(err.message)
    };
  }

  useEffect(() => {
    initLoadItems();
  }, []);


  useEffect(() => {

    const fetchFilteredIssues = async (filters) => {
      try {

        const qparams = new URLSearchParams();

        if (filters.category) qparams.set("category", filters.category);
        if (filters.status) qparams.set("status", filters.status);

        const query = qparams.toString() ? `?${qparams.toString()}` : "";

        console.log(`query string is \n ${query}`);

        const response = await fetch(`http://localhost:4000/api/issues/filter?${qparams}`);

        const dataFilterIssues = await response.json();

        dataFilterIssues.length !== 0 ? setIssues(dataFilterIssues) : (setIssues([]), setError('Your Search Return No Matched Issues. Please try different values'));

      }
      catch (error) {
        console.error('Error fetching filtered items:', error);
      }
    };
    if (filters) {
      setError('');
      fetchFilteredIssues(filters);
    }



  }, [filters.category, filters.status]);


  function handleFilterChange(e) {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  }

  function handleFilterReset() {
    setFilters({ category: '', status: '' })
  }

  async function handleDelete(id) {
    if (!confirm('Delete this issue?')) return;
    try {
      await deleteIssue(id);
      await loadIssues();
    } catch (err) {
      alert(err.message);
    }
  }

  return (
    <main className="containerAllIssues">
      <div className="page-header">
        <h1>Community Issues</h1>
        <div className='issueListControls'>
          <Link className="button newIssue" to="/issues/new">Report Issue
            <FilePlusCorner />
          </Link>
          <Link className="button resetFilter" onClick={handleFilterReset}>Reset Filters
            <ListRestart />
          </Link>
        </div>
      </div>

      <section className="card filters">
        <SelectList label="All Categories" name="category" value={filters.category} items={categories} optionLabelKey="c_type" onChange={handleFilterChange} />
        <SelectList label="All Statuses" name="status" value={filters.status} items={statuses} optionLabelKey="s_type" onChange={handleFilterChange} />
      </section>

      {error && <p className="error">{error}</p>}

      <section className="grid">
        {issues.map((issue) => (
          <article className="card issue-card" key={issue.id}>

            <h2><Link to={`/issues/${issue.id}`}>{issue.title}</Link></h2>

            <div className="badges">
              <span>{issue.category?.c_type}</span>
              <span>{issue.status?.s_type}</span>
            </div>

            {(currentUser && currentUser.id === issue.user?.id) && (
              <div className="actions">
                <button className='editBtn'><Link to={`${issue.id}/edit`} title="Edit issue">✏️ Edit</Link></button>
                <button className='delBtn' onClick={() => handleDelete(issue.id)} title="Delete issue">🗑️ Delete</button>
              </div>
            )}
          </article>
        ))}
      </section>
    </main>
  );
}
