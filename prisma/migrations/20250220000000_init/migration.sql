-- CreateTable
CREATE TABLE "line_messages" (
    "id" TEXT NOT NULL,
    "line_user_id" TEXT NOT NULL,
    "message_id" TEXT NOT NULL,
    "text" TEXT,
    "user_display_name" TEXT,
    "is_replied" BOOLEAN NOT NULL DEFAULT false,
    "received_at" TIMESTAMP(3) NOT NULL,
    "replied_at" TIMESTAMP(3),

    CONSTRAINT "line_messages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "line_messages_message_id_key" ON "line_messages"("message_id");
