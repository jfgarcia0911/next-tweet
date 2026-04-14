-- SELECT: everyone can see tweets
CREATE POLICY "Tweets are viewable by everyone"
ON tweets FOR SELECT
USING (true);

-- INSERT: authenticated users can tweet
CREATE POLICY "Authenticated users can create tweets"
ON tweets FOR INSERT
WITH CHECK (auth.role() = 'authenticated' AND auth.uid() = user_id);

-- UPDATE: only tweet owner can edit
CREATE POLICY "Users can update own tweets"
ON tweets FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- DELETE: only tweet owner can delete
CREATE POLICY "Users can delete own tweets"
ON tweets FOR DELETE
USING (auth.uid() = user_id);