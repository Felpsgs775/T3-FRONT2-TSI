export default function ToggleTema({ tema, onAlternar }) {
  const proximo = tema === 'claro' ? 'escuro' : 'claro'
  return (
    <button
      type="button"
      className="toggle-tema"
      onClick={onAlternar}
      aria-label={`Mudar para tema ${proximo}`}
      title={`Mudar para tema ${proximo}`}
    >
      {tema === 'claro' ? '🌙' : '☀️'}
    </button>
  )
}
