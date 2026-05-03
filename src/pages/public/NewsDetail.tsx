import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';

interface News {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  publishDate?: string;
  category?: string;
  author?: {
    firstName: string;
    lastName: string;
  };
}

const NewsDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [news, setNews] = useState<News | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    api
      .get(`/news/${id}`)
      .then((res) => {
        const data = res.data;
        setNews({
          id: data.id,
          title: data.title,
          content: data.content,
          imageUrl: data.image_url,
          publishDate: data.publish_date,
          category: data.category,
          author: data.author
            ? { firstName: data.author.first_name, lastName: data.author.last_name }
            : undefined,
        });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32">
        <div className="w-10 h-10 border-4 border-asceta-blue border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!news) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-gray-500 text-lg mb-4">News item not found.</p>
        <Link to="/news" className="text-asceta-blue hover:underline">
          ← Back to News
        </Link>
      </div>
    );
  }

  const isPdf = news.content?.toLowerCase().includes('.pdf');

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link to="/news" className="text-asceta-blue hover:underline mb-6 inline-block text-sm">
        ← Back to News
      </Link>

      {news.imageUrl && (
        <img
          src={news.imageUrl}
          alt={news.title}
          className="w-full h-72 object-cover rounded-xl mb-6"
        />
      )}

      {news.category && (
        <span className="text-xs text-asceta-blue font-semibold uppercase tracking-wide">
          {news.category}
        </span>
      )}

      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3 mb-3 leading-tight">
        {news.title}
      </h1>

      <div className="text-sm text-gray-500 flex flex-wrap gap-4 mb-8 pb-6 border-b border-gray-100">
        {news.publishDate && (
          <span>Published: {new Date(news.publishDate).toLocaleDateString()}</span>
        )}
        {news.author && (
          <span>
            By: {news.author.firstName} {news.author.lastName}
          </span>
        )}
      </div>

      {/* Document viewer */}
      {isPdf ? (
        <div className="space-y-4">
          <iframe
            src={news.content}
            title={news.title}
            className="w-full rounded-lg border border-gray-200"
            style={{ height: '80vh' }}
          />
          <a
            href={news.content}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-asceta-blue hover:underline text-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
            Open in new tab
          </a>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 gap-4 border border-dashed border-gray-200 rounded-xl bg-gray-50">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <p className="text-gray-500 text-sm">This document cannot be previewed in the browser.</p>
          <a
            href={news.content}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-asceta-blue text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-asceta-blue/90 transition-colors"
          >
            Download Document
          </a>
        </div>
      )}
    </div>
  );
};

export default NewsDetail;
