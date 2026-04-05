import { Grid, Container, Typography, Paper } from '@mui/material'; // [수정] 컴포넌트 추가
import './App.css';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';

function App() {
  return (
    // [추가] 배경색과 중앙 정렬을 위한 Container 및 Paper 감싸기
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Paper elevation={2} sx={{ p: 4, borderRadius: 3 }}> 
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }} align="center">
          연락처 앱
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}> {/* [수정] size 대신 xs, md 속성 사용 */}
            <ContactForm />
          </Grid>
          <Grid item xs={12} md={6}>
            <ContactList />
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}

export default App;