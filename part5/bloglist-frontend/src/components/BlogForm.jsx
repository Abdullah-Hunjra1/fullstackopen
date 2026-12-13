
import { useState } from 'react'
import styled from 'styled-components'

const FormCard = styled.section`
  width: min(100% - 32px, 520px);
  margin: 28px auto 64px;
  padding: 36px;
  background: #fffefa;
  border: 1px solid #e5e3da;
  border-radius: 8px;
  box-shadow: 0 8px 28px rgba(39, 45, 39, 0.045);
`

const FormHeading = styled.h2`
  margin: 0 0 28px;
  color: #292d29;
  font-family: 'Playfair Display', serif;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.5px;
`

const FormLayout = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`

const FormField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const FormLabel = styled.label`
  color: #454b44;
  font-size: 13px;
  font-weight: 600;
`

const FormInput = styled.input`
  width: 100%;
  min-height: 46px;
  padding: 11px 13px;
  color: #292d29;
  background: #fff;
  border: 1px solid #d9dcd3;
  border-radius: 5px;
  outline: none;
  transition: border-color 150ms ease, box-shadow 150ms ease;

  &:focus {
    border-color: #426b50;
    box-shadow: 0 0 0 3px rgba(66, 107, 80, 0.12);
  }
`

const ButtonRow = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 4px;

  @media (max-width: 420px) {
    flex-direction: column;
  }
`

const PrimaryButton = styled.button`
  min-height: 44px;
  padding: 10px 20px;
  color: #fff;
  background: #315b40;
  border: 1px solid #315b40;
  border-radius: 5px;
  font-weight: 600;
  transition: background 150ms ease;

  &:hover {
    background: #254832;
  }

  &:focus-visible {
    outline: 3px solid rgba(49, 91, 64, 0.25);
    outline-offset: 2px;
  }
`

const SecondaryButton = styled.button`
  min-height: 44px;
  padding: 10px 20px;
  color: #454b44;
  background: transparent;
  border: 1px solid #d9dcd3;
  border-radius: 5px;
  font-weight: 600;
  transition: background 150ms ease;

  &:hover {
    background: #f1f0e9;
  }
`

const BlogForm = ({ createBlog, cancel }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    const success = await createBlog({
      title,
      author,
      url,
    })

    if (success) {
      setTitle('')
      setAuthor('')
      setUrl('')
    }
  }

  return (
    <FormCard>
      <FormHeading>Create a new blog</FormHeading>

      <FormLayout onSubmit={handleSubmit}>
        <FormField>
          <FormLabel htmlFor="blog-title">Title</FormLabel>
          <FormInput
            id="blog-title"
            name="title"
            value={title}
            onChange={({ target }) => setTitle(target.value)}
            required
          />
        </FormField>

        <FormField>
          <FormLabel htmlFor="blog-author">Author</FormLabel>
          <FormInput
            id="blog-author"
            name="author"
            value={author}
            onChange={({ target }) => setAuthor(target.value)}
            required
          />
        </FormField>

        <FormField>
          <FormLabel htmlFor="blog-url">URL</FormLabel>
          <FormInput
            id="blog-url"
            name="url"
            type="url"
            value={url}
            onChange={({ target }) => setUrl(target.value)}
            required
          />
        </FormField>

        <ButtonRow>
          <PrimaryButton type="submit">create</PrimaryButton>
          <SecondaryButton type="button" onClick={cancel}>
            Cancel
          </SecondaryButton>
        </ButtonRow>
      </FormLayout>
    </FormCard>
  )
}

export default BlogForm
