import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from './AuthContext'
import { getReviews, addReview, deleteReview } from './movieService'

function Reviews({ movieId }) {
  const { user } = useAuth()
  const [data, setData] = useState({ reviews: [], average: 0, count: 0 })
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const load = () => getReviews(movieId).then(setData).catch(() => {})

  useEffect(() => {
    load()
  }, [movieId])

  useEffect(() => {
    const mine = user && data.reviews.find((r) => r.user === user.id)
    if (mine) {
      setRating(mine.rating)
      setComment(mine.comment || '')
    }
  }, [data, user])

  const submit = async (e) => {
    e.preventDefault()
    if (!rating) return setError('Pehle stars chuno')
    setError('')
    setBusy(true)
    try {
      await addReview(movieId, { rating, comment })
      await load()
    } catch (err) {
      setError(err.response?.data?.message || 'Kuch gadbad ho gayi')
    } finally {
      setBusy(false)
    }
  }

  const remove = async (id) => {
    await deleteReview(id)
    setRating(0)
    setComment('')
    load()
  }

  return (
    <section className="reviews">
      <div className="reviews-head">
        <h2>Reviews</h2>
        <span>
          {data.count > 0 ? `⭐ ${data.average} (${data.count} reviews)` : 'Abhi koi review nahi'}
        </span>
      </div>

      {user ? (
        <form className="review-form" onSubmit={submit}>
          <div className="stars">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                type="button"
                key={n}
                className={n <= rating ? 'on' : ''}
                onClick={() => setRating(n)}
              >
                ★
              </button>
            ))}
          </div>
          <textarea
            placeholder="Movie kaisi lagi? Apna review likho..."
            maxLength={500}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          {error && <div className="auth-error">{error}</div>}
          <button className="auth-btn" disabled={busy}>
            {busy ? 'Ruko...' : 'Review Submit Karo'}
          </button>
        </form>
      ) : (
        <p className="review-login">
          Review dene ke liye <Link to="/login">Login karo</Link>
        </p>
      )}

      <div className="review-list">
        {data.reviews.map((r) => (
          <div className="review-item" key={r._id}>
            <div className="review-top">
              <strong>{r.userName || 'User'}</strong>
              <span className="review-stars">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
            </div>
            {r.comment && <p>{r.comment}</p>}
            <div className="review-bottom">
              <small>{new Date(r.createdAt).toLocaleDateString('en-IN')}</small>
              {user && (r.user === user.id || user.isAdmin) && (
                <button onClick={() => remove(r._id)}>Delete</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Reviews