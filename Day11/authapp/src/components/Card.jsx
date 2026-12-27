const Card = ({ title, subtitle, children }) => {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
      {title && <h2 className="text-xl font-bold text-gray-800">{title}</h2>}
      {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
      <div className="mt-4">{children}</div>
    </div>
  )
}

export default Card
