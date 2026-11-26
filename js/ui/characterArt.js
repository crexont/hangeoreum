// 동물 캐릭터 색 (걷기 화면 도트 그림, pixelArt.js). 대화 그림은 assets/characters/의 이미지예요.
// face: 털색 / ear: floppy(강아지)·pointy(고양이·여우)·long(토끼)·round(곰·판다·햄스터·너구리)
// snout: 주둥이(털색과 같으면 안 그림) / belly: 배 / bag: 가방 색 / tail: 꼬리 / arms: 팔다리 색(판다)
// inner: 귀 안쪽 / patches: 눈 무늬(판다) / mask: 눈가 띠(너구리) / stripes: 이마 줄무늬
const CHARACTER_ART = {
  jieun:    { face: '#FFF6EA', ear: 'floppy', earColor: '#C98A55', snout: '#FFF6EA', belly: '#FFFFFF', bag: '#C49A6C' },
  minwoo:   { face: '#80848C', ear: 'pointy', earColor: '#80848C', inner: '#A6AAB1', snout: '#80848C', belly: '#979BA2', tail: true },
  neighbor: { face: '#FBF8FD', ear: 'long', earColor: '#FBF8FD', inner: '#F4C0D1', snout: '#FFFFFF', belly: '#FFFFFF' },
  fox:      { face: '#F0A06A', ear: 'pointy', earColor: '#E08A52', inner: '#5B4636', snout: '#FFF6EE', belly: '#FFF6EE', tail: true },
  bear:     { face: '#C4A484', ear: 'round', earColor: '#B08D6A', inner: '#E9D3BB', snout: '#EAD7C0', belly: '#E2CDB2' },
  panda:    { face: '#FFFFFF', ear: 'round', earColor: '#4A4A4A', inner: '#4A4A4A', snout: '#FFFFFF', belly: '#FFFFFF', patches: '#4A4A4A', arms: '#4A4A4A' },
  friendJ:  { face: '#F7D08A', ear: 'round', earColor: '#E8B04A', inner: '#F9C9B5', snout: '#FFF1DC', belly: '#FFF1DC' },
  friendM:  { face: '#B9BEC6', ear: 'round', earColor: '#8C939C', inner: '#5F6670', snout: '#EEF0F2', belly: '#DDE0E4', mask: '#5F6670', tail: true }
};
