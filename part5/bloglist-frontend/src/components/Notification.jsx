import styled from 'styled-components'

const NotificationBox = styled.div`
  width: min(calc(100% - 48px), 1100px);
  margin: 18px auto 0;
  padding: 13px 16px;
  color: ${({ $type }) => $type === 'error' ? '#98463f' : '#315b43'};
  background: ${({ $type }) => $type === 'error' ? '#fff5f3' : '#edf4ec'};
  border: 1px solid ${({ $type }) => $type === 'error' ? '#f0d9d5' : '#d8e6d5'};
  border-left: 3px solid ${({ $type }) => $type === 'error' ? '#b75c52' : '#527d59'};
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;

  @media (max-width: 560px) { width: calc(100% - 32px); }
`

const Notification = ({ message, type }) => {
  if (message === null) return null
  return <NotificationBox $type={type}>{message}</NotificationBox>
}

export default Notification
