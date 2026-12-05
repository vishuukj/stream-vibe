import ShowCard from './ShowCard'

function ShowRow({ id, title, shows }) {
  return (
    <section className="show-row" id={id}>
      <div className="show-row__header">
        <h2 className="show-row__title">{title}</h2>
        <span className="show-row__count">{shows.length} titles</span>
      </div>

      <div className="show-row__list">
        {shows.map((show) => (
          <ShowCard key={show.id} show={show} />
        ))}
      </div>
    </section>
  )
}

export default ShowRow
