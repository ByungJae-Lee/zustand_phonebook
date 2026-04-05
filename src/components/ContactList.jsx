import React from 'react';
import { Box, TextField, Typography, Divider } from '@mui/material'; // [수정] 컴포넌트 추가
import usePhoneBookStore from '../stores/usePhonebookStore';

const ContactList = () => {
  // [수정] searchQuery, setSearchQuery 추가
  const { phoneBook, searchQuery, setSearchQuery } = usePhoneBookStore();

  // [추가] 검색 필터 로직
  const filteredList = phoneBook.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box>
      {/* [추가] 검색창 영역 */}
      <TextField
        fullWidth
        size="small"
        label="이름으로 검색"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        sx={{ mb: 3 }}
      />

      <Box sx={{ maxHeight: '400px', overflowY: 'auto' }}> {/* [추가] 스크롤 영역 */}
        {filteredList.map((item, index) => (
          <Box key={item.id} sx={{ mb: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
              {item.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {item.phoneNumber}
            </Typography>
            {index !== filteredList.length - 1 && <Divider sx={{ mt: 1 }} />} {/* [추가] 구분선 */}
          </Box>
        ))}
        
        {/* [추가] 빈 목록일 때 표시 */}
        {filteredList.length === 0 && (
          <Typography color="text.secondary" align="center">
            연락처가 없습니다.
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default ContactList;