import { Box, CircularProgress } from '@mui/material';
import { Document, Page } from 'react-pdf';
export default function PdfPreview({ fileUrl }: { fileUrl: string }) {
  return (
    <Box sx={{ border:'1px solid #e0e0e0', borderRadius:1, overflow:'hidden', bgcolor:'white' }}>
      <Document file={fileUrl} loading={<Box sx={{ p:4, textAlign:'center' }}><CircularProgress/></Box>}>
        <Page pageNumber={1} width={800}/>
      </Document>
    </Box>
  );
}
