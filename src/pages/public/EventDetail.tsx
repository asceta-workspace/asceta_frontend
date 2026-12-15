import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import { descriptionParagraphs } from '../../utils/htmlText';

interface Event {
  id: string;
  title: string;
  description: string;
  event_date: string;
  location?: string;
  image_url?: string;
  createdBy?: {
    first_name: string;
    last_name: string;
  };
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
};

const EventDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    const fetchEvent = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/events/${id}`);
        setEvent(response.data);
      } catch (err: any) {
        if (err.response?.status === 404) {
          setError('not_found');
        } else {
          setError('failed');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-asceta-blue border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error === 'not_found' || !event) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Event Not Found</h1>
          <p className="text-gray-500 mb-6">This event may have been removed or doesn't exist.</p>
          <Link to="/events" className="inline-flex items-center gap-2 text-asceta-blue hover:underline font-medium">
            ← Back to Events
          </Link>
        </div>
      </div>
    );
  }

  if (error === 'failed') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <p className="text-red-600 mb-4">Failed to load event. Please try again.</p>
          <Link to="/events" className="text-asceta-blue hover:underline">← Back to Events</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Page Banner */}
      <div className="bg-asceta-blue text-white py-10 px-6 text-center">
        <p className="text-xs uppercase tracking-widest font-semibold text-yellow-300 mb-2">
          ASCETA Events
        </p>
        <h1 className="text-2xl md:text-4xl font-bold max-w-3xl mx-auto leading-tight">
          {event.title}
        </h1>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-4xl">

        {/* Back link */}
        <Link to="/events" className="inline-flex items-center gap-1 text-asceta-blue hover:underline text-sm mb-8">
          ← Back to Events
        </Link>

        <article className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          {/* Event Image */}
          {event.image_url && (
            <div className="w-full overflow-hidden">
              <img
                src={event.image_url}
                alt={event.title}
                className="w-full h-auto object-contain"
              />
            </div>
          )}

          <div className="p-8">
            {/* Date / Time / Location info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 bg-gray-50 rounded-xl p-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-asceta-blue/10 flex items-center justify-center flex-shrink-0 text-xl">📅</div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">Date</p>
                  <p className="text-sm font-semibold text-gray-800">{formatDate(event.event_date)}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-asceta-blue/10 flex items-center justify-center flex-shrink-0 text-xl">⏰</div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">Time</p>
                  <p className="text-sm font-semibold text-gray-800">{formatTime(event.event_date)}</p>
                </div>
              </div>
              {event.location && (
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-asceta-blue/10 flex items-center justify-center flex-shrink-0 text-xl">📍</div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">Venue</p>
                    <p className="text-sm font-semibold text-gray-800">{event.location}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            {event.description && (
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-100">
                  About This Event
                </h2>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  {descriptionParagraphs(event.description).map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            )}

            {/* Posted by */}
            {event.createdBy && (
              <p className="mt-8 text-xs text-gray-400">
                Posted by {event.createdBy.first_name} {event.createdBy.last_name}
              </p>
            )}
          </div>
        </article>

        {/* Back CTA */}
        <div className="mt-8 text-center">
          <Link
            to="/events"
            className="inline-flex items-center gap-2 px-6 py-3 bg-asceta-blue text-white rounded-full hover:bg-blue-900 transition font-medium text-sm"
          >
            ← View All Events
          </Link>
        </div>

      </div>
    </div>
  );
};

export default EventDetail;
