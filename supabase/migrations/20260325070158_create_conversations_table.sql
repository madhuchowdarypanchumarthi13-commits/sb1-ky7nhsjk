/*
  # Create Conversations Table for Voice Buddy AI

  ## Description
  This migration creates the conversations table to store the history of user interactions
  with the Voice Buddy AI system. It tracks user messages, AI responses, detected emotions,
  and language preferences.

  ## New Tables
    - `conversations`
      - `id` (uuid, primary key) - Unique identifier for each conversation
      - `user_message` (text) - The message/speech from the student
      - `ai_response` (text) - The motivational response from AI
      - `detected_emotion` (text) - The emotion detected from user's message
      - `language` (text) - Language used (english/telugu)
      - `created_at` (timestamptz) - Timestamp when conversation occurred

  ## Security
    - Enable RLS on conversations table
    - Add policy for public access to read own conversations (no auth required for demo)
    - Add policy for public access to insert conversations
*/

CREATE TABLE IF NOT EXISTS conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_message text NOT NULL,
  ai_response text NOT NULL,
  detected_emotion text NOT NULL DEFAULT 'general',
  language text NOT NULL DEFAULT 'english',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert conversations"
  ON conversations
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can view conversations"
  ON conversations
  FOR SELECT
  TO anon
  USING (true);
