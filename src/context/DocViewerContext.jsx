import { createContext, use, useState } from 'react';
import DocumentViewer from '../components/viewer/DocumentViewer';

const DocViewerContext = createContext(() => {});
export const useDocViewer = () => use(DocViewerContext);

// openSummary(file) shows an agenda or MOM file full screen with its AI summary beside it.
export function DocViewerProvider({ children }) {
  const [file, setFile] = useState(null);
  return (
    <DocViewerContext value={setFile}>
      {children}
      {file && <DocumentViewer key={file.key} file={file} onClose={() => setFile(null)} />}
    </DocViewerContext>
  );
}
