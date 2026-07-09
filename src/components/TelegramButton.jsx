import './TelegramButton.css';

// Telegram Button with paper plane SVG and hover flying animation
export default function TelegramButton({ href = '#', label = 'TELEGRAM' }) {
  return (
    <a className="tg-button" href={href} target="_blank" rel="noopener noreferrer">
      <div className="svg-wrapper-1">
        <div className="svg-wrapper">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24"
            height="24"
          >
            <path fill="none" d="M0 0h24v24H0z" />
            <path
              fill="currentColor"
              d="M1.946 9.315c-.522-.174-.527-.455.01-.634L21.075.903c.513-.171.764.103.6.6L16.206 20.234c-.166.5-.478.47-.69-.03l-4.105-9.697-9.465-4.192z"
            />
          </svg>
        </div>
      </div>
      <span>{label}</span>
    </a>
  );
}
