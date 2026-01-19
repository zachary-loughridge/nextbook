export default function Loading() {
    return (
        <div
            style={{
                minHeight: '200px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: 12,
            }}
        >
            <svg
                width="48"
                height="48"
                viewBox="0 0 50 50"
                aria-hidden="true"
                role="img"
            >
                <circle
                    cx="25"
                    cy="25"
                    r="20"
                    stroke="#e5e7eb"
                    strokeWidth="4"
                    fill="none"
                />
                <path
                    d="M45 25a20 20 0 0 1-20 20"
                    stroke="#3b82f6"
                    strokeWidth="4"
                    strokeLinecap="round"
                    fill="none"
                >
                    <animateTransform
                        attributeName="transform"
                        type="rotate"
                        from="0 25 25"
                        to="360 25 25"
                        dur="0.9s"
                        repeatCount="indefinite"
                    />
                </path>
            </svg>
            <span style={{ color: '#374151' }}>Loading...</span>
        </div>
    );
}