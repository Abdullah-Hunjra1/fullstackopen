import { useState } from 'react'
import styled from 'styled-components'

const FormCard = styled.section`
  width: min(100%, 650px);
  margin: 0 auto 40px;
  padding: 30px;
  background: #fff;
  border: 1px solid #e6ebe3;
  border-radius: 14px;
  box-shadow: 0 10px 30px rgba(37, 54, 39, 0.035);

  @media (max-width: 560px) { padding: 22px 18px; }
`

const FormHeading = styled.h2`
  margin: 0 0 7px;
  color: #29362b;
  font-family: 'Manrope', sans-serif;
  font-size: 19px;
  font-weight: 800;
  letter-spacing: -0.5px;
`

const FormCopy = styled.p`
  margin: 0 0 24px;
  color: #879186;
  font-size: 12px;
  line-height: 1.6;
`

const FormLayout = styled.form`
  display: grid;
  gap: 18px;
`

const FormField = styled.div`
  display: grid;
  gap: 7px;
`

const FormLabel = styled.label`
  color: #59665a;
  font-size: 11px;
  font-weight: 800;
`

const FormInput = styled.input`
  width: 100%;
  min-height: 45px;
  padding: 0 13px;
  color: #29362b;
  background: #fbfcfa;
  border: 1px solid #dfe6dc;
  border-radius: 8px;
  outline: none;
  font-size: 12px;
  transition: border 150ms ease, box-shadow 150ms ease;

  &:focus {
    background: #fff;
    border-color: #6d9273;
    box-shadow: 0 0 0 3px rgba(49, 91, 67, 0.1);
  }
`

const ButtonRow = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 5px;

  @media (max-width: 420px) { flex-direction: column; }
`

const PrimaryButton = styled.button`
  min-height: 41px;
  padding: 0 18px;
  color: #fff;
  background: #315b43;
  border: 1px solid #315b43;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 800;

  &:hover { background: #244632; }
  &:focus-visible { outline: 3px solid rgba(49, 91, 67, 0.2); outline-offset: 2px; }
`

const SecondaryButton = styled.button`
  min-height: 41px;
  padding: 0 18px;
  color: #5e6b5e;
  background: #fff;
  border: 1px solid #e0e7dd;
  border-radius: 8px;
  font-size: 11px;
  font-weight: 800;

  &:hover { background: #f5f7f3; }
`

const BlogForm = ({ createBlog, cancel }) => {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    const success = await createBlog({ title, author, url })
    if (success) {
      setTitle('')
      setAuthor('')
      setUrl('')
    }
  }

  return (
    <FormCard>
      <FormHeading>Create new blog</FormHeading>
      <FormCopy>Give your entry a clear title and add the original source.</FormCopy>
      <FormLayout onSubmit={handleSubmit}>
        <FormField>
          <FormLabel htmlFor="blog-title">Title</FormLabel>
          <FormInput
            id="blog-title"
            name="title"
            value={title}
            onChange={({ target }) => setTitle(target.value)}
            placeholder="e.g. The future of web development"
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
            placeholder="Author name"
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
            placeholder="https://example.com/article"
            required
          />
        </FormField>
        <ButtonRow>
          <PrimaryButton type="submit">create</PrimaryButton>
          <SecondaryButton type="button" onClick={cancel}>Cancel</SecondaryButton>
        </ButtonRow>
      </FormLayout>
    </FormCard>
  )
}

export default BlogForm
