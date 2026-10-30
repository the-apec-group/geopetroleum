import React from "react";

interface SchemaMarkupProps {
  id?: string;
  data: Record<string, unknown> | Record<string, unknown>[];
}

const SchemaMarkup: React.FC<SchemaMarkupProps> = ({ id, data }) => {
  const safeJson = JSON.stringify(data).replace(/</g, "\\u003c");
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: safeJson }}
    />
  );
};

export default SchemaMarkup;
