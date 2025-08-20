import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../lib/api';
import { useParams } from 'react-router-dom';
import { Box, Chip, Grid, Paper, Stack, Tab, Tabs, Typography, Button, Checkbox, List, ListItem, ListItemText } from '@mui/material';
import { useState } from 'react';
import PdfPreview from '../components/PdfPreview';

export default function PackageDetail() {
  const { id='' } = useParams();
  const qc = useQueryClient();
  const [tab,setTab]=useState(0);
  const { data } = useQuery({ queryKey:['package',id], queryFn: ()=> api.getPackage(id) });

  const setStatus = useMutation({ mutationFn: (s:string)=>api.setStatus(id,s), onSuccess:()=>qc.invalidateQueries({queryKey:['package',id]}) });

  if (!data) return null;
  return (
    <Stack spacing={2}>
      <Paper sx={{ p:2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="h6">{data.customer?.name}</Typography>
            <Typography color="text.secondary">{data.site?.address1}, {data.site?.city}</Typography>
          </Box>
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip label={data.permitType?.label}/>
            <Chip color="primary" label={data.status}/>
            <Button onClick={()=>setStatus.mutate('SUBMITTED')}>Mark Submitted</Button>
          </Stack>
        </Stack>
      </Paper>
      <Paper>
        <Tabs value={tab} onChange={(_,v)=>setTab(v)} variant="scrollable">
          <Tab label="Checklist"/><Tab label="PDFs"/><Tab label="Attachments"/><Tab label="Activity"/>
        </Tabs>
        {tab===0 && (
          <Box sx={{ p:2 }}>
            <List dense>
              {data.checklistItems?.sort((a:any,b:any)=>a.order-b.order).map((c:any)=>(
                <ListItem key={c.id} secondaryAction={<Checkbox checked={c.completed}/>}>
                  <ListItemText primary={c.label} secondary={c.required?'Required':'Optional'}/>
                </ListItem>
              ))}
            </List>
          </Box>
        )}
        {tab===1 && (
          <Box sx={{ p:2 }}>
            {data.filledPdfs?.length
              ? <PdfPreview fileUrl={`/api/files?path=${encodeURIComponent(data.filledPdfs[0].filePath)}`}/>
              : <Typography color="text.secondary">No filled PDFs yet.</Typography>}
          </Box>
        )}
        {tab===2 && (
          <Box sx={{ p:2 }}>
            {data.documents?.length ? (
              <Grid container spacing={2}>
                {data.documents.map((d:any)=>(
                  <Grid key={d.id} item xs={12} md={6} lg={4}>
                    <Paper sx={{ p:1.5 }}>
                      <Typography variant="body2">{d.name}</Typography>
                      <Button size="small" href={`/api/files?path=${encodeURIComponent(d.filePath)}`} target="_blank">Open</Button>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            ) : <Typography color="text.secondary">No attachments.</Typography>}
          </Box>
        )}
        {tab===3 && <Box sx={{ p:2 }}><Typography color="text.secondary">Audit log UI coming soon.</Typography></Box>}
      </Paper>
    </Stack>
  );
}
