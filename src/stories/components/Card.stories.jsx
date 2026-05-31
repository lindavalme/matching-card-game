import Card from '../../components/Card.jsx'

export default {
  title: 'Components/Card',
  component: Card,
  argTypes: {
    isFlipped:    { control: 'boolean' },
    isMatched:    { control: 'boolean' },
    isMismatched: { control: 'boolean' },
  },
}

const Wrapper = ({ children }) => (
  <div style={{ width: 100, height: 100 }}>{children}</div>
)

export const FaceDown = () => (
  <Wrapper>
    <Card emoji="🐶" isFlipped={false} isMatched={false} isMismatched={false} index={0} onClick={() => {}} />
  </Wrapper>
)

export const FaceUp = () => (
  <Wrapper>
    <Card emoji="🐶" isFlipped={true} isMatched={false} isMismatched={false} index={0} onClick={() => {}} />
  </Wrapper>
)

export const Matched = () => (
  <Wrapper>
    <Card emoji="🐶" isFlipped={true} isMatched={true} isMismatched={false} index={0} onClick={() => {}} />
  </Wrapper>
)

export const Mismatch = () => (
  <Wrapper>
    <Card emoji="🐶" isFlipped={true} isMatched={false} isMismatched={true} index={0} onClick={() => {}} />
  </Wrapper>
)

export const ImageCard = () => (
  <Wrapper>
    <Card
      emoji="https://yowhigeaycnkvcqsuhxu.supabase.co/storage/v1/object/public/card-faces/nanabooboo/face-01.png"
      isFlipped={true} isMatched={false} isMismatched={false} index={0} onClick={() => {}}
    />
  </Wrapper>
)

export const AllStates = () => (
  <div style={{ display: 'flex', gap: 12 }}>
    {[
      { label: 'Face down', isFlipped: false, isMatched: false, isMismatched: false },
      { label: 'Face up',   isFlipped: true,  isMatched: false, isMismatched: false },
      { label: 'Matched',   isFlipped: true,  isMatched: true,  isMismatched: false },
      { label: 'Mismatch',  isFlipped: true,  isMatched: false, isMismatched: true  },
    ].map(s => (
      <div key={s.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <div style={{ width: 90, height: 90 }}>
          <Card emoji="🐶" {...s} index={0} onClick={() => {}} />
        </div>
        <span style={{ fontSize: 11, fontFamily: 'var(--font-label)', color: 'var(--text-secondary)' }}>
          {s.label}
        </span>
      </div>
    ))}
  </div>
)
