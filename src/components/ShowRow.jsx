import ShowCard from './ShowCard'

function ShowRow({
  id,
  title,
  shows,
  watchlist = [],
  onSelectShow,
  onToggleWatchlist,
  emptyMessage,
}) {
  return (
    <section className="show-row" id={id}>
      <div className="show-row__header">
        <h2 className="show-row__title">{title}</h2>
        <span className="show-row__count">
          {shows.length} {shows.length === 1 ? 'title' : 'titles'}
        </span>
      </div>

      {shows.length === 0 && emptyMessage ? (
        <div className="show-row__empty">
          <p className="show-row__empty-text">{emptyMessage}</p>
        </div>
      ) : (
        <div className="show-row__list">
          {shows.map((show) => (
            <ShowCard
              key={show.id}
              show={show}
              isInWatchlist={watchlist.includes(show.id)}
              onSelectShow={onSelectShow}
              onToggleWatchlist={onToggleWatchlist}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default ShowRow
