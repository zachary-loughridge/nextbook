 'use client'

import { useMemo, useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import useGetDetails, { DetailsResult } from '../api/useGetDetails';

export default function BookDetailPage() {
    const searchParams = useSearchParams()
    const book = useMemo(() => searchParams?.get('book') ?? 'Untitled Book', [searchParams]);
    const [details, setDetails] = useState<string>('Loading...');
    const [cover, setCover] = useState<string | null>(null);

    useEffect(() => {
        let mounted = true
        setDetails('Loading...')
        useGetDetails(book)
            .then((d: DetailsResult) => { if (mounted) { setDetails(d.summary); setCover(d.coverUrl ?? null) } })
            .catch(() => { if (mounted) setDetails('Error loading details') })
        return () => { mounted = false }
    }, [book])

    return (
        <main className="wrap">
            <nav className="breadcrumb" aria-label="Breadcrumb">
                <a className="crumbLink" href="/">Home</a>
                <span className="sep">/</span>
                <span className="current" aria-current="page">Book Detail</span>
            </nav>
            <h1 className="heading">{book}</h1>

            <p className="bookDetails">{details}</p>
            {cover ? (
                <img src={cover} alt={`${book} cover`} className="coverImage" />
            ) : null}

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

                .coverImage {
                    margin-top: 16px;
                    max-width: 240px;
                    width: 100%;
                    border-radius: 6px;
                    box-shadow: 0 6px 18px rgba(2,6,23,0.06);
                }

                /* Slightly elevate open item */
                .listItem.open .trigger {
                    box-shadow: 0 6px 18px rgba(2,6,23,0.06);
                }
            `}</style>
        </main>
    )
}


