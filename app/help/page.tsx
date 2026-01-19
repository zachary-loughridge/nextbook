'use client'
import { useState } from 'react'

type Item = { id: number; title: string; content: string }

const ITEMS: Item[] = [
    { id: 1, title: 'Building and running the application', content: 'npm run build, npm run start OR just npm run dev' },
    { id: 2, title: 'Account settings', content: 'Dummy details: change email, password, and preferences.' },
    { id: 3, title: 'Billing & plans', content: 'Dummy details: plan overview, invoices, and payment methods.' },
    { id: 4, title: 'Troubleshooting', content: 'Dummy details: common issues and how to resolve them.' },
]

export default function HelpPage() {
    const [openId, setOpenId] = useState<number | null>(null)

    return (
        <main className="wrap">
            <nav className="breadcrumb" aria-label="Breadcrumb">
                <a className="crumbLink" href="/">Home</a>
                <span className="sep">/</span>
                <span className="current" aria-current="page">Help</span>
            </nav>
            <h1 className="heading">Help</h1>

            <ul className="list" role="list">
                {ITEMS.map((it) => {
                    const isOpen = openId === it.id
                    return (
                        <li className={`listItem ${isOpen ? 'open' : ''}`} key={it.id}>
                            <button
                                className="trigger"
                                onClick={() => setOpenId(isOpen ? null : it.id)}
                                aria-expanded={isOpen}
                                aria-controls={`panel-${it.id}`}
                                id={`trigger-${it.id}`}
                            >
                                <span className="bullet">•</span>
                                <span className="title">{it.title}</span>
                                <span className="chev" aria-hidden>{isOpen ? '▲' : '▾'}</span>
                            </button>

                            <div
                                id={`panel-${it.id}`}
                                role="region"
                                aria-labelledby={`trigger-${it.id}`}
                                className="panel"
                                style={{ maxHeight: isOpen ? '240px' : '0px' }}
                            >
                                <div className="panelInner">
                                    <p>{it.content}</p>
                                    <p>More dummy detail text to illustrate expansion area.</p>
                                </div>
                            </div>
                        </li>
                    )
                })}
            </ul>

            <style jsx>{`
                .wrap {
                    min-height: 100vh;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    padding: 48px 16px;
                    background: #f7fafc;
                    color: #0f172a;
                    font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
                }

                .heading {
                    margin: 0 0 24px;
                    font-size: 28px;
                    font-weight: 600;
                }

                .breadcrumb {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                    margin-bottom: 12px;
                    font-size: 14px;
                    color: #475569;
                }

                .crumbLink {
                    color: #0ea5e9;
                    text-decoration: none;
                }

                .crumbLink:hover { text-decoration: underline; }

                .sep { color: #94a3b8; }

                .list {
                    width: 100%;
                    max-width: 720px;
                    list-style: none;
                    padding: 0;
                    margin: 0;
                    border-radius: 8px;
                }

                .listItem + .listItem {
                    margin-top: 8px;
                }

                .trigger {
                    width: 100%;
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    padding: 14px 16px;
                    background: #ffffff;
                    border: 1px solid #e6edf3;
                    border-radius: 8px;
                    cursor: pointer;
                    text-align: left;
                    transition: box-shadow 0.15s ease, transform 0.08s ease;
                }

                .trigger:active { transform: translateY(1px); }
                .trigger:focus { outline: 3px solid rgba(59,130,246,0.2); }

                .bullet {
                    color: #2563eb;
                    font-weight: 700;
                    margin-left: -2px;
                }

                .title {
                    flex: 1;
                    font-weight: 500;
                }

                .chev {
                    opacity: 0.7;
                    font-size: 12px;
                }

                .panel {
                    overflow: hidden;
                    transition: max-height 240ms cubic-bezier(.2,.8,.2,1);
                    border-left: 1px solid #e6edf3;
                    border-right: 1px solid #e6edf3;
                    border-bottom: 1px solid #e6edf3;
                    border-radius: 0 0 8px 8px;
                    background: #ffffff;
                }

                .panelInner {
                    padding: 12px 16px 16px;
                    color: #334155;
                    line-height: 1.5;
                }

                /* Slightly elevate open item */
                .listItem.open .trigger {
                    box-shadow: 0 6px 18px rgba(2,6,23,0.06);
                }
            `}</style>
        </main>
    )
}