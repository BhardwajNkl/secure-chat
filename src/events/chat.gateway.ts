import { Cache, CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject } from '@nestjs/common';
import {
    WebSocketGateway,
    SubscribeMessage,
    MessageBody,
    WebSocketServer,
    ConnectedSocket
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({
    cors: {
        origin: '*',
    },
})
export class ChatGateway {
    @WebSocketServer()
    server: Server;

    constructor(@Inject(CACHE_MANAGER) private cacheManager: Cache) { }

    // when a client browser connects
    handleConnection(client: Socket) {
        console.log(`Client connected: ${client.id}`);
    }

    // when a client browser disconnects
    handleDisconnect(client: Socket) {
        console.log(`Client disconnected: ${client.id}`);
    }

    // when a user logs in
    @SubscribeMessage('LOGIN')
    handleLogin(
        @MessageBody() message: { userId: string },
        @ConnectedSocket() client: Socket,
    ) {
        console.log('User login:', message, client.id);
        this.cacheManager.set(message.userId, client.id);
    }

    // when a user logs out
    @SubscribeMessage('LOGOUT')
    handleLogout(
        @MessageBody() message: { userId: string },
        @ConnectedSocket() client: Socket,
    ) {
        console.log('User logout:', message, client.id);
        this.cacheManager.del(message.userId);
    }

    // when user sends a message to another user
    @SubscribeMessage('SEND_MESSAGE')
    async handleMessage(
        @MessageBody() message: { senderId: string; receiverId: string; messageContent: string },
        @ConnectedSocket() client: Socket,
    ) {
        console.log('Received message:', message);
        // send to specific receiver
        const receiverSocketId = await this.cacheManager.get<string>(message.receiverId);
        if (!receiverSocketId) {
            console.log("user is not online! cannot send message");
            return;
        }
        
        this.server.to(receiverSocketId).emit('RECEIVE_MESSAGE', message);
    }
}
