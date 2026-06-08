import { useState, useEffect } from 'react';

import { getAllCategories, getAllStatuses } from '../services/api.js';

import SelectList from "./SelectList.jsx";
// import Input from "./Input.jsx";

import VoteInput from './VoteInput.jsx';

export default function IssueForm({ initialValues, onSubmit, buttonText }) {
  let isEdit = false;

  const [arrCategories, setArrCategories] = useState([]);

  const [arrStatuses, setArrStatus] = useState([]);

  const [error, setError] = useState('');

  const [form, setForm] = useState(initialValues || {
    title: '',
    description: '',
    votes: 0,
    fk_categoryId: 1,
    fk_statusId: 1
  });

  async function loadLookUps() {
    try {

      setArrCategories(await getAllCategories());
      setArrStatus(await getAllStatuses());

    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadLookUps();
    // console.log(categoryData);
  }, []);

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }


  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (!form.title.trim() || !form.description.trim()) {
      setError('Title and description are required.');
      return;
    }

    try {
      await onSubmit(form);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit}>

      {error && <p className="error">{error}</p>}

      <label>
        Title
        <input name="title" value={form.title} onChange={handleChange} maxLength="100" required />
      </label>


      <label>
        Description
        <textarea name="description" value={form.description} onChange={handleChange} required />
      </label>

      <VoteInput label="Votes" name="votes" value={form.votes} onChange={handleChange} />


      <SelectList label="Categories" name="category" value={form.fk_categoryId} items={arrCategories} optionLabelKey="c_type" onChange={(e) =>
        setForm({ ...form, fk_categoryId: parseInt(e.target.value) })} />



      <SelectList label="Statuses" name="status" value={form.fk_statusId} items={arrStatuses} optionLabelKey="s_type" onChange={(e) =>
        setForm({ ...form, fk_statusId: parseInt(e.target.value) })} />

      <button type="submit">{buttonText}</button>
    </form>
  );
}
