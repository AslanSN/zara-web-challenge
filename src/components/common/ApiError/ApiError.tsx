'use client'

import styles from './ApiError.module.scss'

/**
 * A full-width error state shown when data cannot be retrieved from the API
 * (e.g. the Marvel service is down or unavailable). Matches the site styling.
 *
 * @param {string} [message] - Optional technical detail to display below the message.
 * @return {JSX.Element} The rendered error state.
 */
const ApiError = ({ message }: { message?: string }): JSX.Element => (
	<section className={styles.api_error} role="alert" aria-live="assertive">
		<div className={styles.content}>
			<svg
				className={styles.icon}
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
				aria-hidden="true"
			>
				<path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
				<line x1="12" y1="9" x2="12" y2="13" />
				<line x1="12" y1="17" x2="12.01" y2="17" />
			</svg>

			<h1 className={styles.title}>Data unavailable</h1>

			<p className={styles.lead}>
				We couldn&apos;t retrieve the data right now. The Marvel API is
				currently down or unavailable.
			</p>
			<p className={styles.hint}>Please try again in a few moments.</p>

			<button
				type="button"
				className={styles.retry}
				onClick={() => window.location.reload()}
			>
				Try again
			</button>

			{message && <p className={styles.detail}>{message}</p>}
		</div>
	</section>
)

export default ApiError
