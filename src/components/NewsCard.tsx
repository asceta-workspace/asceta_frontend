interface NewsCardProps {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  publishDate?: string;
  category?: string;
}

const NewsCard: React.FC<NewsCardProps> = ({
  title,
  content,
  imageUrl,
  publishDate,
  category,
}) => {
  const formattedDate = publishDate ? new Date(publishDate).toLocaleDateString() : '';
  const isPdf = content?.toLowerCase().includes('.pdf');

  return (
    <a href={content} target="_blank" rel="noopener noreferrer" className="block">
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow h-full">
        {imageUrl && (
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-48 object-cover"
          />
        )}
        <div className="p-4 flex flex-col gap-2">
          {category && (
            <span className="text-xs text-asceta-blue font-semibold uppercase tracking-wide">
              {category}
            </span>
          )}
          <h3 className="text-xl font-bold text-gray-800 leading-snug">{title}</h3>
          <div className="flex items-center gap-2 text-asceta-blue text-sm mt-1">
            <svg
              className="w-4 h-4 shrink-0"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isPdf ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              )}
            </svg>
            <span>{isPdf ? 'View PDF' : 'View Document'}</span>
          </div>
          {formattedDate && (
            <p className="text-xs text-gray-500 mt-auto">{formattedDate}</p>
          )}
        </div>
      </div>
    </a>
  );
};

export default NewsCard;
