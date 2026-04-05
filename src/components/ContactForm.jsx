import { Box, Button, TextField } from '@mui/material';
import React, { useState } from 'react';
import usePhoneBookStore from '../stores/usePhonebookStore';

const ContactForm = () => {
  const [name, setName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const { addContact } = usePhoneBookStore();
  
  const handleAddContact = () => {
    if (!name.trim() || !phoneNumber.trim()) return;
    addContact(name, phoneNumber);
    setName(''); // [추가] 입력 후 초기화
    setPhoneNumber(''); // [추가] 입력 후 초기화
  };

  return (
    <Box
      display={'flex'}
      flexDirection={'column'}
      gap={2}
    >
      <TextField
        fullWidth // [추가] 가로 꽉 채우기
        label="이름"
        variant="outlined"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <TextField
        fullWidth // [추가] 가로 꽉 채우기
        label="전화번호"
        variant="outlined"
        value={phoneNumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
      />
      <Button
        variant="contained" // [수정] 더 돋보이게 색상 채우기
        size="large"
        onClick={handleAddContact}
        sx={{ py: 1.5 }} // [추가] 버튼 높이 조절
      >
        연락처 추가
      </Button>
    </Box>
  );
};

export default ContactForm;