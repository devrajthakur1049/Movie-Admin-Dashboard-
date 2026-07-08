import React from 'react';

const GENRES = ['Action', 'Sci-Fi', 'Drama', 'Comedy', 'Crime'];
const STATUSES = ['Running', 'Housefull', 'Ended', 'Special'];

const EMPTY_FORM = {
  title: '',
  genre: 'Action',
  rating: 8.0,
  price: 350,
  seats: 200,
  shows: 10,
  status: 'Running',
  director: '',
  duration: '',
  poster: '🎬',
};

export function validateMovieForm(form) {
  const errors = {};

  if (!form.title.trim()) {
    errors.title = 'Title is required';
  } else if (form.title.trim().length < 2) {
    errors.title = 'Title must be at least 2 characters';
  }

  if (!form.director.trim()) {
    errors.director = 'Director is required';
  } else if (form.director.trim().length < 2) {
    errors.director = 'Director must be at least 2 characters';
  }

  if (!form.duration.trim()) {
    errors.duration = 'Duration is required';
  } else if (!/^\d+\s*(min|hr|h|m)/i.test(form.duration)) {
    errors.duration = 'Duration must be in format like "148 min" or "2h 28m"';
  }

  if (!form.price || form.price <= 0) {
    errors.price = 'Price must be greater than 0';
  } else if (form.price > 10000) {
    errors.price = 'Price cannot exceed ₹10,000';
  }

  if (!form.rating || form.rating < 0) {
    errors.rating = 'Rating must be at least 0';
  } else if (form.rating > 10) {
    errors.rating = 'Rating cannot exceed 10';
  }

  if (!form.seats || form.seats <= 0) {
    errors.seats = 'Seats must be greater than 0';
  } else if (form.seats > 1000) {
    errors.seats = 'Seats cannot exceed 1000';
  }

  if (!form.shows || form.shows <= 0) {
    errors.shows = 'Shows must be greater than 0';
  } else if (form.shows > 50) {
    errors.shows = 'Shows cannot exceed 50';
  }

  return errors;
}

export default function MovieForm({ form, setForm, onSubmit, onCancel, mode }) {
  const errors = validateMovieForm(form);
  const hasErrors = Object.keys(errors).length > 0;

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (hasErrors) return;
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-3">
        {[
          { label: 'Title', key: 'title', type: 'text', placeholder: 'Enter movie title' },
          { label: 'Director', key: 'director', type: 'text', placeholder: 'Enter director name' },
          { label: 'Duration', key: 'duration', type: 'text', placeholder: 'e.g., 148 min' },
        ].map(({ label, key, type, placeholder }) => (
          <div key={key}>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              {label} <span className="text-red-500">*</span>
            </label>
            <input
              type={type}
              value={form[key]}
              onChange={e => handleChange(key, e.target.value)}
              placeholder={placeholder}
              className={`w-full px-3 py-2 rounded-xl border bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white text-sm outline-none transition-colors ${
                errors[key] 
                  ? 'border-red-300 dark:border-red-700 focus:border-red-500' 
                  : 'border-slate-200 dark:border-slate-600 focus:border-indigo-500'
              }`}
            />
            {errors[key] && (
              <p className="text-xs text-red-500 mt-1">{errors[key]}</p>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Price (₹)', key: 'price', min: 1, max: 10000 },
          { label: 'Rating', key: 'rating', min: 0, max: 10, step: 0.1 },
          { label: 'Seats', key: 'seats', min: 1, max: 1000 },
          { label: 'Shows', key: 'shows', min: 1, max: 50 },
        ].map(({ label, key, min, max, step = 1 }) => (
          <div key={key}>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
              {label} <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              value={form[key]}
              onChange={e => handleChange(key, parseFloat(e.target.value) || 0)}
              min={min}
              max={max}
              step={step}
              className={`w-full px-3 py-2 rounded-xl border bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white text-sm outline-none transition-colors ${
                errors[key] 
                  ? 'border-red-300 dark:border-red-700 focus:border-red-500' 
                  : 'border-slate-200 dark:border-slate-600 focus:border-indigo-500'
              }`}
            />
            {errors[key] && (
              <p className="text-xs text-red-500 mt-1">{errors[key]}</p>
            )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
            Genre <span className="text-red-500">*</span>
          </label>
          <select
            value={form.genre}
            onChange={e => handleChange('genre', e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white text-sm outline-none focus:border-indigo-500"
          >
            {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
            Status <span className="text-red-500">*</span>
          </label>
          <select
            value={form.status}
            onChange={e => handleChange('status', e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-800 dark:text-white text-sm outline-none focus:border-indigo-500"
          >
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-600 text-sm text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={hasErrors}
          className={`flex-1 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
            hasErrors
              ? 'bg-slate-300 dark:bg-slate-600 text-slate-500 dark:text-slate-400 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          {mode === 'add' ? 'Add Movie' : 'Save Changes'}
        </button>
      </div>
    </form>
  );
}

export { EMPTY_FORM };
