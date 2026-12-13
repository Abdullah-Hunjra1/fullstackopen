
import styled from 'styled-components'

const NotificationBox = styled.div`
  margin: 20px 5%;
  padding: 14px 18px;
  color: ${({ $type }) =>
    $type === 'error' ? '#9b3932' : '#315b40'};
  background: ${({ $type }) =>
    $type === 'error' ? '#fbefed' : '#edf3ed'};
  border: 1px solid
    ${({ $type }) =>
      $type === 'error' ? '#e8c7c2' : '#cbdacb'};
  border-left: 4px solid
    ${({ $type }) =>
      $type === 'error' ? '#b94a40' : '#426b50'};
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
`

const Notification = ({ message, type }) => {
  if (message === null) {
    return null
  }

  return (
    <NotificationBox $type={type}>
      {message}
    </NotificationBox>
  )
}

export default Notification
